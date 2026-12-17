/* Функция для Yandex Cloud Functions (Node.js 18+).
   Проверяет вход через Telegram и хранит прогресс учеников в Object Storage.

   Переменные окружения:
     BOT_TOKEN          токен Telegram-бота от @BotFather
     SESSION_SECRET     длинная случайная строка для подписи сессий
     BUCKET             имя бакета Object Storage
     ACCESS_KEY_ID      статический ключ сервисного аккаунта
     SECRET_ACCESS_KEY  секретная часть ключа
     ALLOWED_ORIGIN     https://kitsunego.ru (через запятую можно добавить другие)

   Запросы (параметр ?action=):
     POST auth      { telegram: {...данные от виджета...} } → { token, user }
     GET  progress  → { progress }
     PUT  progress  { progress } → { ok: true }
     POST logout    → { ok: true } (сессии без состояния, браузер просто забывает токен) */
'use strict';

const crypto = require('crypto');
const { S3Client, GetObjectCommand, PutObjectCommand } = require('@aws-sdk/client-s3');

const SESSION_DAYS = 90;
const AUTH_MAX_AGE = 24 * 60 * 60; // данные от Telegram действительны сутки
const MAX_PROGRESS_BYTES = 200 * 1024;

const s3 = new S3Client({
  region: 'ru-central1',
  endpoint: 'https://storage.yandexcloud.net',
  credentials: {
    accessKeyId: process.env.ACCESS_KEY_ID || '',
    secretAccessKey: process.env.SECRET_ACCESS_KEY || ''
  }
});

function origins() {
  return (process.env.ALLOWED_ORIGIN || 'https://kitsunego.ru').split(',').map((s) => s.trim());
}

function reply(event, status, data) {
  const origin = (event.headers && (event.headers.Origin || event.headers.origin)) || '';
  const allowed = origins();
  return {
    statusCode: status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0],
      'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin'
    },
    body: data == null ? '' : JSON.stringify(data)
  };
}

function safeEqual(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/* ---------- Проверка данных от виджета Telegram ----------
   https://core.telegram.org/widgets/login#checking-authorization */
function checkTelegram(data) {
  if (!data || typeof data !== 'object' || !data.hash || !data.id) return null;
  const checkString = Object.keys(data)
    .filter((k) => k !== 'hash' && data[k] != null)
    .sort()
    .map((k) => k + '=' + data[k])
    .join('\n');
  const secret = crypto.createHash('sha256').update(process.env.BOT_TOKEN || '').digest();
  const hash = crypto.createHmac('sha256', secret).update(checkString).digest('hex');
  if (!safeEqual(hash, data.hash)) return null;
  if (Math.floor(Date.now() / 1000) - Number(data.auth_date) > AUTH_MAX_AGE) return null;
  return {
    id: String(data.id),
    first_name: data.first_name || '',
    last_name: data.last_name || '',
    username: data.username || '',
    photo_url: data.photo_url || ''
  };
}

/* ---------- Сессии: подписанный токен «id.срок.подпись» ---------- */
function sign(payload) {
  return crypto.createHmac('sha256', process.env.SESSION_SECRET || '').update(payload).digest('base64url');
}
function makeToken(userId) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_DAYS * 86400;
  const payload = userId + '.' + exp;
  return payload + '.' + sign(payload);
}
function readToken(event) {
  const h = (event.headers && (event.headers.Authorization || event.headers.authorization)) || '';
  const token = h.replace(/^Bearer\s+/i, '');
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const payload = parts[0] + '.' + parts[1];
  if (!safeEqual(sign(payload), parts[2])) return null;
  if (Number(parts[1]) < Date.now() / 1000) return null;
  return parts[0];
}

/* ---------- Хранилище ---------- */
async function getJson(key) {
  try {
    const res = await s3.send(new GetObjectCommand({ Bucket: process.env.BUCKET, Key: key }));
    return JSON.parse(await res.Body.transformToString());
  } catch (e) {
    if (e.name === 'NoSuchKey' || (e.$metadata && e.$metadata.httpStatusCode === 404)) return null;
    throw e;
  }
}
async function putJson(key, value) {
  await s3.send(new PutObjectCommand({
    Bucket: process.env.BUCKET,
    Key: key,
    Body: JSON.stringify(value),
    ContentType: 'application/json'
  }));
}
const userKey = (id) => 'users/tg-' + id.replace(/[^0-9]/g, '') + '.json';

function parseBody(event) {
  if (!event.body) return {};
  const raw = event.isBase64Encoded ? Buffer.from(event.body, 'base64').toString('utf8') : event.body;
  if (raw.length > MAX_PROGRESS_BYTES) throw new Error('too_large');
  return JSON.parse(raw);
}

module.exports.handler = async function (event) {
  const method = (event.httpMethod || 'GET').toUpperCase();
  if (method === 'OPTIONS') return reply(event, 204, null);
  const action = (event.queryStringParameters && event.queryStringParameters.action) || '';

  let body;
  try { body = parseBody(event); } catch (e) { return reply(event, 400, { error: 'Некорректный запрос' }); }

  try {
    if (action === 'auth' && method === 'POST') {
      const user = checkTelegram(body.telegram);
      if (!user) return reply(event, 401, { error: 'Telegram не подтвердил вход' });
      const saved = (await getJson(userKey(user.id))) || { created: new Date().toISOString(), progress: null };
      saved.user = user;
      saved.lastLogin = new Date().toISOString();
      await putJson(userKey(user.id), saved);
      return reply(event, 200, { token: makeToken(user.id), user });
    }

    if (action === 'logout') return reply(event, 200, { ok: true });

    const userId = readToken(event);
    if (!userId) return reply(event, 401, { error: 'Нужно войти заново' });

    if (action === 'progress' && method === 'GET') {
      const saved = await getJson(userKey(userId));
      return reply(event, 200, { progress: saved ? saved.progress : null });
    }
    if (action === 'progress' && method === 'PUT') {
      if (!body.progress || typeof body.progress !== 'object' || Array.isArray(body.progress)) {
        return reply(event, 400, { error: 'Нет прогресса' });
      }
      const saved = (await getJson(userKey(userId))) || { created: new Date().toISOString() };
      saved.progress = body.progress;
      saved.updated = new Date().toISOString();
      await putJson(userKey(userId), saved);
      return reply(event, 200, { ok: true });
    }

    return reply(event, 404, { error: 'Неизвестный запрос' });
  } catch (e) {
    console.error(e);
    return reply(event, 500, { error: 'Ошибка сервера' });
  }
};
