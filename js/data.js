/* Контент: вопросы теста уровня и уроки пути обучения.
   Типы заданий:
   - choice: выбрать один вариант (answer — индекс в options)
   - build:  собрать фразу из слов (answer — массив слов по порядку, extra — лишние слова) */
window.KITSUNE_DATA = {
  languages: {
    en: {
      name: 'Английский',
      levels: ['A1', 'A2', 'B1', 'B2', 'C1'],
      levelNames: ['Начальный', 'Элементарный', 'Средний', 'Выше среднего', 'Продвинутый'],
      test: [
        // A1
        { level: 0, q: 'I ___ a student.', options: ['am', 'is', 'are', 'be'], answer: 0 },
        { level: 0, q: 'Как по-английски «яблоко»?', options: ['apple', 'orange', 'table', 'window'], answer: 0 },
        { level: 0, q: 'She ___ two brothers.', options: ['have', 'has', 'having', 'haves'], answer: 1 },
        // A2
        { level: 1, q: 'Yesterday I ___ to the cinema.', options: ['go', 'gone', 'went', 'going'], answer: 2 },
        { level: 1, q: "There aren't ___ eggs in the fridge.", options: ['some', 'any', 'no', 'much'], answer: 1 },
        { level: 1, q: 'This book is ___ than that one.', options: ['interestinger', 'most interesting', 'more interesting', 'the more interesting'], answer: 2 },
        // B1
        { level: 2, q: 'I have lived here ___ 2015.', options: ['for', 'since', 'from', 'during'], answer: 1 },
        { level: 2, q: 'If it rains tomorrow, we ___ at home.', options: ['will stay', 'would stay', 'stayed', 'are staying will'], answer: 0 },
        { level: 2, q: 'The letter ___ yesterday.', options: ['sent', 'has sent', 'was sent', 'is sending'], answer: 2 },
        // B2
        { level: 3, q: 'If I ___ you, I would accept the offer.', options: ['am', 'were', 'will be', 'had'], answer: 1 },
        { level: 3, q: 'She suggested ___ a taxi.', options: ['to take', 'take', 'took', 'taking'], answer: 3 },
        { level: 3, q: 'By the time we arrived, the film ___.', options: ['had already started', 'already starts', 'has already started', 'was already start'], answer: 0 },
        // C1
        { level: 4, q: '___ had I sat down when the phone rang.', options: ['No sooner', 'Hardly', 'Already', 'Seldom'], answer: 1 },
        { level: 4, q: "I'd rather you ___ smoke in here.", options: ["don't", 'not', "didn't", "won't"], answer: 2 },
        { level: 4, q: 'Что значит «to beat around the bush»?', options: ['Бить тревогу', 'Ходить вокруг да около', 'Рубить сплеча', 'Уйти в кусты'], answer: 1 }
      ],
      units: [
        {
          title: 'Приветствия', icon: '👋', level: 0,
          tasks: [
            { type: 'choice', q: 'Как перевести «Hello»?', options: ['Пока', 'Привет', 'Спасибо', 'Извините'], answer: 1 },
            { type: 'choice', q: 'Как спросить «Как дела?»', options: ['How are you?', 'Who are you?', 'Where are you?', 'How old are you?'], answer: 0 },
            { type: 'build', q: 'Соберите: «Меня зовут Анна»', answer: ['My', 'name', 'is', 'Anna'], extra: ['are', 'me'] },
            { type: 'choice', q: 'Как перевести «Goodbye»?', options: ['Доброе утро', 'До свидания', 'Добро пожаловать', 'Привет'], answer: 1 }
          ]
        },
        {
          title: 'Еда', icon: '🍎', level: 1,
          tasks: [
            { type: 'choice', q: 'Как по-английски «хлеб»?', options: ['butter', 'bread', 'beer', 'bean'], answer: 1 },
            { type: 'build', q: 'Соберите: «Я люблю кофе»', answer: ['I', 'like', 'coffee'], extra: ['likes', 'tea'] },
            { type: 'choice', q: 'Что значит «I\'m hungry»?', options: ['Я устал', 'Я голоден', 'Мне холодно', 'Я спешу'], answer: 1 },
            { type: 'choice', q: 'Can I have ___ water, please?', options: ['a', 'many', 'some', 'an'], answer: 2 }
          ]
        },
        {
          title: 'Путешествия', icon: '✈️', level: 2,
          tasks: [
            { type: 'choice', q: 'Как перевести «Where is the station?»', options: ['Где вокзал?', 'Когда поезд?', 'Где отель?', 'Сколько ехать?'], answer: 0 },
            { type: 'choice', q: "I've never ___ to Japan.", options: ['gone', 'went', 'been', 'be'], answer: 2 },
            { type: 'build', q: 'Соберите: «Сколько это стоит?»', answer: ['How', 'much', 'does', 'it', 'cost?'], extra: ['many', 'is'] },
            { type: 'choice', q: 'Что значит «luggage»?', options: ['Билет', 'Багаж', 'Паспорт', 'Посадка'], answer: 1 }
          ]
        },
        {
          title: 'Работа', icon: '💼', level: 3,
          tasks: [
            { type: 'choice', q: 'Что значит «deadline»?', options: ['Крайний срок', 'Совещание', 'Отпуск', 'Зарплата'], answer: 0 },
            { type: 'choice', q: "I'm looking forward to ___ you.", options: ['meet', 'meeting', 'met', 'be meet'], answer: 1 },
            { type: 'build', q: 'Соберите: «Я отвечаю за проект»', answer: ['I', 'am', 'responsible', 'for', 'the', 'project'], extra: ['of', 'on'] },
            { type: 'choice', q: 'Что значит «to apply for a job»?', options: ['Уволиться', 'Подать заявку на работу', 'Получить повышение', 'Работать удалённо'], answer: 1 }
          ]
        },
        {
          title: 'Идиомы', icon: '🎭', level: 4,
          tasks: [
            { type: 'choice', q: 'Что значит «a piece of cake»?', options: ['Кусок пирога', 'Проще простого', 'Сладкая жизнь', 'Мелочь'], answer: 1 },
            { type: 'choice', q: 'Что значит «to break the ice»?', options: ['Разрядить обстановку', 'Нарушить обещание', 'Поссориться', 'Замёрзнуть'], answer: 0 },
            { type: 'choice', q: 'Что значит «once in a blue moon»?', options: ['Каждый вечер', 'Крайне редко', 'В полнолуние', 'Никогда'], answer: 1 },
            { type: 'build', q: 'Соберите: «Лучше поздно, чем никогда»', answer: ['Better', 'late', 'than', 'never'], extra: ['then', 'ever'] }
          ]
        }
      ]
    },

    jp: {
      name: 'Японский',
      levels: ['N5', 'N4', 'N3', 'N2', 'N1'],
      levelNames: ['Начальный', 'Элементарный', 'Средний', 'Выше среднего', 'Продвинутый'],
      test: [
        // N5
        { level: 0, q: 'Как читается «あ»?', options: ['а', 'о', 'и', 'э'], answer: 0 },
        { level: 0, q: 'Как по-японски «спасибо»?', options: ['さようなら', 'ありがとう', 'すみません', 'おはよう'], answer: 1 },
        { level: 0, q: 'わたし ___ がくせいです。', options: ['を', 'に', 'は', 'で'], answer: 2 },
        // N4
        { level: 1, q: 'Вежливая форма глагола «たべる»:', options: ['たべます', 'たべない', 'たべて', 'たべた'], answer: 0 },
        { level: 1, q: 'としょかん ___ ほんを よみます。', options: ['を', 'で', 'へ', 'が'], answer: 1 },
        { level: 1, q: 'Что значит кандзи «山»?', options: ['Река', 'Дерево', 'Гора', 'Огонь'], answer: 2 },
        // N3
        { level: 2, q: 'Что значит «雨が降りそうです»?', options: ['Похоже, пойдёт дождь', 'Говорят, шёл дождь', 'Дождь закончился', 'Дождя не будет'], answer: 0 },
        { level: 2, q: '先生が本を貸して ___。', options: ['あげました', 'くれました', 'やりました', 'さしあげました'], answer: 1 },
        { level: 2, q: '日本に来た ___ なので、まだ慣れていません。', options: ['だけ', 'しか', 'まで', 'ばかり'], answer: 3 },
        // N2
        { level: 3, q: 'Что значит «〜にもかかわらず»?', options: ['Благодаря', 'Несмотря на', 'Вместо', 'Ради'], answer: 1 },
        { level: 3, q: '明日は試験があるので、遊ぶ ___。', options: ['わけがない', 'はずだ', 'わけにはいかない', 'ことになる'], answer: 2 },
        { level: 3, q: 'Как читается «経験»?', options: ['きょうけん', 'けいけん', 'けいげん', 'きょうげん'], answer: 1 },
        // N1
        { level: 4, q: 'Что значит «〜を余儀なくされる»?', options: ['Быть вынужденным', 'Получить возможность', 'Отказаться', 'Быть удостоенным'], answer: 0 },
        { level: 4, q: '社長 ___、忙しさが違う。', options: ['にとって', 'によって', 'ともなると', 'なりに'], answer: 2 },
        { level: 4, q: 'Как читается «概ね»?', options: ['がいね', 'おおよね', 'ほぼね', 'おおむね'], answer: 3 }
      ],
      units: [
        {
          title: 'Хирагана', icon: 'あ', level: 0,
          tasks: [
            { type: 'choice', q: 'Как читается «か»?', options: ['са', 'ка', 'та', 'на'], answer: 1 },
            { type: 'choice', q: 'Что значит «ねこ»?', options: ['Собака', 'Кошка', 'Рыба', 'Птица'], answer: 1 },
            { type: 'build', q: 'Соберите: «Доброе утро» (вежливо)', answer: ['おはよう', 'ございます'], extra: ['こんばんは'] },
            { type: 'choice', q: 'Как читается «す»?', options: ['су', 'цу', 'ру', 'му'], answer: 0 }
          ]
        },
        {
          title: 'Знакомство', icon: '🙇', level: 1,
          tasks: [
            { type: 'choice', q: 'Что значит «はじめまして»?', options: ['До встречи', 'Приятно познакомиться', 'Извините', 'С возвращением'], answer: 1 },
            { type: 'build', q: 'Соберите: «Я Анна»', answer: ['わたし', 'は', 'アンナ', 'です'], extra: ['を', 'ます'] },
            { type: 'choice', q: 'Что значит «がくせい»?', options: ['Учитель', 'Студент', 'Врач', 'Друг'], answer: 1 },
            { type: 'choice', q: 'Что говорят в конце знакомства?', options: ['よろしくおねがいします', 'いただきます', 'ただいま', 'おやすみなさい'], answer: 0 }
          ]
        },
        {
          title: 'Еда и покупки', icon: '🍣', level: 2,
          tasks: [
            { type: 'choice', q: 'Что значит «みず»?', options: ['Чай', 'Вода', 'Рис', 'Молоко'], answer: 1 },
            { type: 'choice', q: 'Что значит «これは いくらですか»?', options: ['Что это?', 'Сколько это стоит?', 'Где это?', 'Это вкусно?'], answer: 1 },
            { type: 'build', q: 'Соберите: «Я ем суши»', answer: ['わたし', 'は', 'すし', 'を', 'たべます'], extra: ['に', 'のみます'] },
            { type: 'choice', q: 'Что значит кандзи «肉»?', options: ['Рыба', 'Мясо', 'Овощи', 'Хлеб'], answer: 1 }
          ]
        },
        {
          title: 'По городу', icon: '🏯', level: 3,
          tasks: [
            { type: 'choice', q: 'Что значит «駅»?', options: ['Станция', 'Больница', 'Магазин', 'Школа'], answer: 0 },
            { type: 'choice', q: 'Что значит «まっすぐ行ってください»?', options: ['Поверните налево', 'Идите прямо', 'Подождите здесь', 'Вернитесь назад'], answer: 1 },
            { type: 'build', q: 'Соберите: «Где туалет?»', answer: ['トイレ', 'は', 'どこ', 'ですか'], extra: ['なに', 'を'] },
            { type: 'choice', q: 'Что значит кандзи «右»?', options: ['Лево', 'Право', 'Верх', 'Низ'], answer: 1 }
          ]
        },
        {
          title: 'Вежливая речь', icon: '🎎', level: 4,
          tasks: [
            { type: 'choice', q: 'Что значит «いらっしゃいませ»?', options: ['Добро пожаловать', 'Приятного аппетита', 'Счастливого пути', 'Спокойной ночи'], answer: 0 },
            { type: 'choice', q: '«召し上がる» — уважительная форма глагола:', options: ['Идти', 'Есть', 'Говорить', 'Видеть'], answer: 1 },
            { type: 'choice', q: '«申す» — скромная форма глагола:', options: ['Делать', 'Говорить', 'Приходить', 'Знать'], answer: 1 },
            { type: 'build', q: 'Соберите: «Спасибо за работу» (коллеге)', answer: ['お疲れ様', 'です'], extra: ['ありがとう'] }
          ]
        }
      ]
    }
  }
};
