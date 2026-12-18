/* Времена английского языка: 12 основных времён и другие способы сказать о будущем.
   Поля темы:
   name — название времени, ru — по-русски, f — формула, idea — главная мысль;
   use — [когда употребляется, пример, перевод];
   form — [знак, как строится] для утверждения, отрицания и вопроса;
   markers — слова-подсказки; ex — [пример, перевод]; tip — частая ошибка;
   tasks — упражнения: c(вопрос, варианты, индекс ответа), b(вопрос, 'слова ответа', 'лишние слова').
   Транскрипция строится из словаря IPA (js/translit-en.js), слова этого раздела добавлены в конце файла. */
(function () {
  function c(q, o, a) { return { type: 'choice', q: q, options: o, answer: a }; }
  function b(q, s, e) { return { type: 'build', q: q, answer: s.split(' '), extra: e ? e.split(' ') : [] }; }

  var groups = [
    { id: 'present', title: 'Настоящее · Present', text: 'Что происходит обычно, прямо сейчас или уже дало результат.' },
    { id: 'past', title: 'Прошедшее · Past', text: 'Что случилось, шло или закончилось раньше другого события в прошлом.' },
    { id: 'future', title: 'Будущее · Future', text: 'Что произойдёт, будет идти или закончится к моменту в будущем.' },
    { id: 'more', title: 'Ещё о будущем', text: 'Going to, договорённости, «вот-вот» и будущее в прошедшем: в речи они встречаются чаще, чем will.' }
  ];

  var tenses = [
    /* ===== Настоящее ===== */
    {
      group: 'present', name: 'Present Simple', ru: 'Настоящее простое', f: 'V / V+s',
      idea: 'Факты, привычки и то, что происходит регулярно. Не важно, происходит ли действие прямо сейчас.',
      use: [
        ['Привычки и регулярные действия', 'I get up at seven every day.', 'Я встаю в семь каждый день.'],
        ['Факты и общие истины', 'Water boils at a hundred degrees.', 'Вода кипит при ста градусах.'],
        ['Расписания и программы', 'The shop opens at nine.', 'Магазин открывается в девять.'],
        ['Состояния: know, like, want, love', 'I know your brother.', 'Я знаю твоего брата.']
      ],
      form: [
        ['+', 'I / you / we / they work · he / she / it works'],
        ['−', "I don't work · she doesn't work"],
        ['?', 'Do you work? · Does she work?']
      ],
      markers: 'always, usually, often, sometimes, never, every day, on Mondays',
      ex: [
        ['She works in a bank.', 'Она работает в банке.'],
        ["We don't eat meat.", 'Мы не едим мясо.'],
        ['Does he play tennis?', 'Он играет в теннис?'],
        ['My brother lives in London.', 'Мой брат живёт в Лондоне.'],
        ['I usually drink coffee in the morning.', 'Утром я обычно пью кофе.']
      ],
      tip: "С he, she, it к глаголу добавляется -s: she works. В отрицании и вопросе -s «переезжает» в does, а глагол остаётся без окончания: she doesn't work, а не she doesn't works.",
      tasks: [
        c('She ___ tea every morning.', ['drink', 'drinks', 'is drinking', 'drank'], 1),
        c('They ___ in Moscow.', ['lives', 'live', 'are live', 'living'], 1),
        c('___ your brother speak English?', ['Do', 'Does', 'Is', 'Are'], 1),
        c('He ___ meat. Он не ест мясо.', ["don't eat", "doesn't eat", "doesn't eats", 'not eat'], 1),
        c('The sun ___ in the east.', ['rise', 'rises', 'is rising', 'rose'], 1),
        c('Как сказать «Я обычно встаю в семь»?', ['I usually get up at seven.', 'I am usually get up at seven.', 'I usually gets up at seven.', 'I get usually up at seven.'], 0),
        b('Соберите: «Она работает в банке»', 'She works in a bank', 'work on'),
        b('Соберите: «Ты любишь кофе?»', 'Do you like coffee?', 'Does likes')
      ]
    },
    {
      group: 'present', name: 'Present Continuous', ru: 'Настоящее длительное', f: 'am / is / are + V-ing',
      idea: 'Действие идёт прямо сейчас или в текущий период: «сейчас читаю», «в этом месяце живу у родителей».',
      use: [
        ['Прямо сейчас, в момент речи', 'I am reading a book now.', 'Я сейчас читаю книгу.'],
        ['Временно, в этот период', 'She is living with her parents this month.', 'В этом месяце она живёт у родителей.'],
        ['Изменения и тенденции', 'It is getting cold.', 'Становится холодно.'],
        ['Договорённость о будущем', 'We are meeting tomorrow.', 'Мы встречаемся завтра.']
      ],
      form: [
        ['+', 'I am working · he / she / it is working · you / we / they are working'],
        ['−', "I'm not working · she isn't working · they aren't working"],
        ['?', 'Are you working? · Is she working?']
      ],
      markers: 'now, right now, at the moment, today, this week, Look! Listen!',
      ex: [
        ['Look! It is raining.', 'Смотри! Идёт дождь.'],
        ['What are you doing?', 'Что ты делаешь?'],
        ["They aren't watching TV.", 'Они не смотрят телевизор.'],
        ['She is studying Japanese this year.', 'В этом году она изучает японский.'],
        ['Is he sleeping?', 'Он спит?']
      ],
      tip: 'Глаголы состояния (know, like, want, understand, believe) обычно не ставят в Continuous: I know the answer, а не I am knowing the answer.',
      tasks: [
        c('Look! The children ___ in the garden.', ['play', 'plays', 'are playing', 'is playing'], 2),
        c('I ___ a letter right now.', ['write', 'am writing', 'writes', 'is writing'], 1),
        c('___ she sleeping?', ['Is', 'Are', 'Does', 'Do'], 0),
        c('We ___ TV at the moment. Мы сейчас не смотрим телевизор.', ["don't watch", "aren't watching", "isn't watching", 'not watching'], 1),
        c('What ___ you doing?', ['do', 'is', 'are', 'does'], 2),
        c('Выберите правильный вариант:', ['I am knowing the answer.', 'I know the answer.', 'I knowing the answer.', 'I am know the answer.'], 1),
        b('Соберите: «Сейчас идёт дождь»', 'It is raining now', 'rains does'),
        b('Соберите: «Что ты делаешь?»', 'What are you doing?', 'do is')
      ]
    },
    {
      group: 'present', name: 'Present Perfect', ru: 'Настоящее совершённое', f: 'have / has + V3',
      idea: 'Действие уже произошло, и сейчас важен его результат. Когда именно это было, не говорят.',
      use: [
        ['Результат виден сейчас', 'I have lost my keys.', 'Я потерял ключи (и сейчас их нет).'],
        ['Опыт: было ли это в жизни', 'Have you ever been to Japan?', 'Ты когда-нибудь был в Японии?'],
        ['Период ещё не закончился: today, this week', 'I have drunk three cups of coffee today.', 'Сегодня я выпил три чашки кофе.'],
        ['Состояние длится до сих пор: for, since', 'I have known him for ten years.', 'Я знаю его десять лет.']
      ],
      form: [
        ['+', 'I / you / we / they have worked · he / she / it has worked (V3 — третья форма: worked, seen, done)'],
        ['−', "I haven't worked · she hasn't worked"],
        ['?', 'Have you worked? · Has she worked?']
      ],
      markers: 'already, just, yet, ever, never, recently, so far, since, for, today, this week',
      ex: [
        ['I have just finished my work.', 'Я только что закончил работу.'],
        ['She has already seen this film.', 'Она уже видела этот фильм.'],
        ["We haven't eaten yet.", 'Мы ещё не ели.'],
        ['He has lived here for five years.', 'Он живёт здесь пять лет.'],
        ['Have you ever been to London?', 'Ты когда-нибудь был в Лондоне?']
      ],
      tip: 'Present Perfect не сочетается с точным временем в прошлом (yesterday, last week, in 2010). Скажите I saw him yesterday, а не I have seen him yesterday.',
      tasks: [
        c('I ___ my keys. Я не могу открыть дверь.', ['lose', 'have lost', 'am losing', 'has lost'], 1),
        c('She ___ already ___ this film.', ['has / seen', 'have / seen', 'has / saw', 'is / seeing'], 0),
        c('___ you ever been to London?', ['Did', 'Has', 'Have', 'Are'], 2),
        c("We haven't finished ___.", ['already', 'yet', 'ever', 'just'], 1),
        c('Выберите правильный вариант:', ['I have seen him yesterday.', 'I saw him yesterday.', 'I have see him yesterday.', 'I seen him yesterday.'], 1),
        c('He ___ here for five years.', ['lives', 'has lived', 'is living', 'live'], 1),
        b('Соберите: «Я только что поел»', 'I have just eaten', 'has ate'),
        b('Соберите: «Ты когда-нибудь был в Японии?»', 'Have you ever been to Japan?', 'Has did')
      ]
    },
    {
      group: 'present', name: 'Present Perfect Continuous', ru: 'Настоящее совершённое длительное', f: 'have / has been + V-ing',
      idea: 'Действие началось в прошлом и длится до сих пор или только что закончилось. Важно, как долго оно идёт.',
      use: [
        ['Длится до сих пор: for, since', 'I have been learning English for two years.', 'Я учу английский уже два года.'],
        ['Вопрос «как долго?»', 'How long have you been waiting?', 'Как долго ты ждёшь?'],
        ['Только что закончилось, видны следы', 'I am tired because I have been working all day.', 'Я устал, потому что работал весь день.']
      ],
      form: [
        ['+', 'I / you / we / they have been working · he / she / it has been working'],
        ['−', "I haven't been working · she hasn't been working"],
        ['?', 'Have you been working? · How long has she been working?']
      ],
      markers: 'for, since, all day, how long, lately, recently',
      ex: [
        ['She has been waiting for an hour.', 'Она ждёт уже час.'],
        ['It has been raining since morning.', 'Дождь идёт с утра.'],
        ['How long have you been living here?', 'Как долго ты здесь живёшь?'],
        ["He hasn't been sleeping well lately.", 'В последнее время он плохо спит.'],
        ['We have been talking for three hours.', 'Мы разговариваем уже три часа.']
      ],
      tip: 'For + период (for two hours, for a year), since + момент начала (since Monday, since morning). По-русски здесь часто настоящее время: «Я жду уже час» — I have been waiting for an hour.',
      tasks: [
        c('I ___ English for two years.', ['learn', 'am learning', 'have been learning', 'learned'], 2),
        c('She has been waiting ___ an hour.', ['since', 'for', 'from', 'during'], 1),
        c('It has been raining ___ morning.', ['for', 'since', 'from', 'at'], 1),
        c('How long ___ you been living here?', ['are', 'did', 'have', 'has'], 2),
        c('He is tired because he ___ all day.', ['has been working', 'is working', 'works', 'have been working'], 0),
        c('Как сказать «Я жду тебя уже час»?', ['I wait for you for an hour.', 'I am waiting for you an hour.', 'I have been waiting for you for an hour.', 'I waited for you since an hour.'], 2),
        b('Соберите: «Мы живём здесь с весны»', 'We have been living here since spring', 'for has'),
        b('Соберите: «Как долго ты ждёшь?»', 'How long have you been waiting?', 'has did')
      ]
    },

    /* ===== Прошедшее ===== */
    {
      group: 'past', name: 'Past Simple', ru: 'Прошедшее простое', f: 'V2 / V-ed',
      idea: 'Законченное действие в прошлом. Обычно понятно, когда оно было: вчера, в прошлом году, два дня назад.',
      use: [
        ['Законченное действие в известное время', 'I saw him yesterday.', 'Я видел его вчера.'],
        ['Цепочка действий одно за другим', 'He came home, had dinner and went to bed.', 'Он пришёл домой, поужинал и лёг спать.'],
        ['Привычки в прошлом', 'She walked to school every day.', 'Она каждый день ходила в школу пешком.']
      ],
      form: [
        ['+', 'I / you / he / she / we / they worked (правильные глаголы: -ed; неправильные: вторая форма — went, saw, did)'],
        ['−', "I didn't work · she didn't go"],
        ['?', 'Did you work? · Did she go?']
      ],
      markers: 'yesterday, last week, last year, ago, in 2010, when I was a child',
      ex: [
        ['I visited my grandmother yesterday.', 'Вчера я навестил бабушку.'],
        ['We went to the cinema last week.', 'На прошлой неделе мы ходили в кино.'],
        ["She didn't call me.", 'Она мне не позвонила.'],
        ['Did you see that film?', 'Ты видел тот фильм?'],
        ['They moved to Moscow two years ago.', 'Они переехали в Москву два года назад.']
      ],
      tip: 'В отрицании и вопросе глагол возвращается в начальную форму, ведь прошлое уже показывает did: Did you go? — а не Did you went?',
      tasks: [
        c('I ___ to the cinema yesterday.', ['go', 'went', 'have gone', 'was go'], 1),
        c('She ___ me last night. Она не позвонила мне.', ["didn't call", "didn't called", "doesn't call", "wasn't call"], 0),
        c('___ you see that film?', ['Do', 'Were', 'Did', 'Have'], 2),
        c('They moved to Moscow two years ___.', ['ago', 'before', 'since', 'last'], 0),
        c('We ___ a great time last summer.', ['have', 'had', 'has had', 'haved'], 1),
        c('Выберите правильный вариант:', ['Did you went there?', 'Did you go there?', 'Do you went there?', 'Have you went there?'], 1),
        b('Соберите: «Я купил новую машину»', 'I bought a new car', 'buy did'),
        b('Соберите: «Где ты был вчера?»', 'Where were you yesterday?', 'was did')
      ]
    },
    {
      group: 'past', name: 'Past Continuous', ru: 'Прошедшее длительное', f: 'was / were + V-ing',
      idea: 'Действие шло, было в процессе в определённый момент в прошлом.',
      use: [
        ['Процесс в момент в прошлом', 'At eight o\'clock we were having dinner.', 'В восемь часов мы ужинали.'],
        ['Длинное действие прервало короткое', 'I was sleeping when the phone rang.', 'Я спал, когда зазвонил телефон.'],
        ['Два процесса одновременно: while', 'She was cooking while he was reading.', 'Она готовила, пока он читал.']
      ],
      form: [
        ['+', 'I / he / she / it was working · you / we / they were working'],
        ['−', "I wasn't working · they weren't working"],
        ['?', 'Were you working? · Was she working?']
      ],
      markers: 'at five o\'clock yesterday, at that moment, when, while, all evening',
      ex: [
        ['What were you doing yesterday evening?', 'Что ты делал вчера вечером?'],
        ["They weren't listening to me.", 'Они меня не слушали.'],
        ['It was snowing all day.', 'Весь день шёл снег.'],
        ['I was walking home when I met Tom.', 'Я шёл домой, когда встретил Тома.'],
        ['Was she working at that moment?', 'Она работала в тот момент?']
      ],
      tip: 'Длинное фоновое действие — Past Continuous, короткое, которое его прервало, — Past Simple: I was walking home (шёл) when I met Tom (встретил).',
      tasks: [
        c('I ___ when the phone rang.', ['slept', 'was sleeping', 'am sleeping', 'were sleeping'], 1),
        c('At eight o\'clock they ___ dinner.', ['were having', 'was having', 'had been', 'are having'], 0),
        c('What ___ you doing yesterday at five?', ['did', 'was', 'were', 'are'], 2),
        c('She was cooking ___ he was reading.', ['while', 'when', 'during', 'for'], 0),
        c('I was walking home when I ___ Tom.', ['was meeting', 'met', 'meet', 'have met'], 1),
        c('Как сказать «Они меня не слушали»?', ["They didn't listening to me.", "They weren't listening to me.", "They wasn't listening to me.", 'They not listened to me.'], 1),
        b('Соберите: «Шёл снег»', 'It was snowing', 'were snowed'),
        b('Соберите: «Что ты делал в семь?»', 'What were you doing at seven?', 'was did')
      ]
    },
    {
      group: 'past', name: 'Past Perfect', ru: 'Прошедшее совершённое («предпрошедшее»)', f: 'had + V3',
      idea: 'Действие случилось раньше другого действия в прошлом.',
      use: [
        ['Раньше другого события в прошлом', 'When I arrived, the train had already left.', 'Когда я приехал, поезд уже ушёл.'],
        ['Закончилось к моменту в прошлом', 'She had finished her work by ten o\'clock.', 'К десяти часам она закончила работу.'],
        ['В пересказе чужих слов', 'He said he had lost his phone.', 'Он сказал, что потерял телефон.']
      ],
      form: [
        ['+', 'I / you / he / she / we / they had worked'],
        ['−', "I hadn't worked"],
        ['?', 'Had you worked?']
      ],
      markers: 'already, by the time, before, after, by six o\'clock, never … before',
      ex: [
        ['I had never seen the sea before that trip.', 'До той поездки я никогда не видел моря.'],
        ['Had you met him before the party?', 'Ты встречал его до вечеринки?'],
        ["We hadn't eaten, so we were hungry.", 'Мы не ели, поэтому были голодны.'],
        ['After she had read the letter, she called me.', 'Прочитав письмо, она позвонила мне.'],
        ['When we came, the film had already started.', 'Когда мы пришли, фильм уже начался.']
      ],
      tip: 'Если действия идут по порядку, Past Perfect не нужен: I came home and cooked dinner. Он нужен, когда надо показать, что одно случилось раньше другого.',
      tasks: [
        c('When we arrived, the film ___.', ['already started', 'had already started', 'has already started', 'was already start'], 1),
        c('She ___ her homework by six o\'clock.', ['had finished', 'has finished', 'finish already', 'was finish'], 0),
        c('I ___ never ___ the sea before that trip.', ['have / seen', 'had / seen', 'had / saw', 'was / seeing'], 1),
        c('He said he ___ his phone.', ['lost', 'has lost', 'had lost', 'loses'], 2),
        c('___ you met him before the party?', ['Have', 'Did', 'Had', 'Were'], 2),
        c('Как сказать «Когда я позвонил, она уже ушла»?', ['When I called, she already left.', 'When I called, she had already left.', 'When I had called, she already leaves.', 'When I call, she has already left.'], 1),
        b('Соберите: «Поезд уже ушёл»', 'The train had already left', 'has leave'),
        b('Соберите: «Я не видел его раньше»', 'I had not seen him before', 'have saw')
      ]
    },
    {
      group: 'past', name: 'Past Perfect Continuous', ru: 'Прошедшее совершённое длительное', f: 'had been + V-ing',
      idea: 'Действие длилось какое-то время до момента в прошлом.',
      use: [
        ['Длилось до момента в прошлом', 'I had been waiting for an hour when she came.', 'Я ждал уже час, когда она пришла.'],
        ['Объясняет состояние в прошлом', 'He was tired because he had been running.', 'Он устал, потому что бегал.']
      ],
      form: [
        ['+', 'I / you / he / she / we / they had been working'],
        ['−', "I hadn't been working"],
        ['?', 'Had you been working? · How long had you been working?']
      ],
      markers: 'for, since, how long, before, when, all day',
      ex: [
        ['They had been living in Paris for five years before they moved.', 'Они прожили в Париже пять лет, прежде чем переехали.'],
        ['How long had you been working there?', 'Как долго ты там проработал?'],
        ['The ground was wet. It had been raining.', 'Земля была мокрой: шёл дождь.'],
        ['She had been crying, so her eyes were red.', 'Она плакала, поэтому глаза были красные.'],
        ['We had been talking for an hour when he arrived.', 'Мы разговаривали уже час, когда он пришёл.']
      ],
      tip: 'Это Present Perfect Continuous, сдвинутый в прошлое: вместо have / has been ставим had been.',
      tasks: [
        c('I ___ for an hour when she came.', ['was waiting', 'had been waiting', 'have been waiting', 'waited'], 1),
        c('He was tired because he ___.', ['has been running', 'had been running', 'is running', 'runs'], 1),
        c('They had been living there ___ five years.', ['since', 'for', 'ago', 'during'], 1),
        c('How long ___ you been working there before you left?', ['have', 'had', 'did', 'were'], 1),
        c('The ground was wet. It ___.', ['had been raining', 'has been raining', 'is raining', 'rains'], 0),
        c('Выберите правильный вариант:', ['She had been study all night.', 'She had been studying all night.', 'She has been studied all night.', 'She had being studying all night.'], 1),
        b('Соберите: «Мы ждали уже два часа»', 'We had been waiting for two hours', 'have since'),
        b('Соберите: «Она долго плакала»', 'She had been crying for a long time', 'has since')
      ]
    },

    /* ===== Будущее ===== */
    {
      group: 'future', name: 'Future Simple', ru: 'Будущее простое', f: 'will + V',
      idea: 'Решение, принятое в момент речи, обещание, предложение помощи или предположение о будущем.',
      use: [
        ['Решил прямо сейчас', "It is cold. I will close the window.", 'Холодно. Я закрою окно.'],
        ['Обещание и помощь', 'I will help you.', 'Я тебе помогу.'],
        ['Предположение: I think, probably', 'I think it will rain.', 'Думаю, пойдёт дождь.'],
        ['Факт о будущем', 'I will be thirty next year.', 'В следующем году мне будет тридцать.']
      ],
      form: [
        ['+', "I / you / he / she / we / they will work (коротко: I'll, she'll)"],
        ['−', "I won't work (= will not)"],
        ['?', 'Will you work?']
      ],
      markers: "tomorrow, next week, soon, in two days, I think, probably, I'm sure",
      ex: [
        ['I will call you tomorrow.', 'Я позвоню тебе завтра.'],
        ["She won't be late.", 'Она не опоздает.'],
        ['Will you help me?', 'Ты мне поможешь?'],
        ["I'm sure you will pass the exam.", 'Уверен, ты сдашь экзамен.'],
        ['We will probably stay at home.', 'Мы, наверное, останемся дома.']
      ],
      tip: 'После when, if, before, after, as soon as будущее выражается настоящим временем: I will call you when I arrive, а не when I will arrive.',
      tasks: [
        c('It is cold. I ___ close the window.', ['will', 'am', 'did', 'have'], 0),
        c('I think it ___ tomorrow.', ['rains', 'will rain', 'is raining', 'rained'], 1),
        c('She ___ be late. Она не опоздает.', ["won't", "doesn't", "isn't", "willn't"], 0),
        c('___ you help me with this bag?', ['Do', 'Are', 'Will', 'Did'], 2),
        c('I will call you when I ___ home.', ['will get', 'get', 'got', 'getting'], 1),
        c('Как сказать «Обещаю, я тебе помогу»?', ['I promise I help you.', 'I promise I will help you.', 'I promise I am helping you.', 'I promise I helped you.'], 1),
        b('Соберите: «Я позвоню тебе завтра»', 'I will call you tomorrow', 'am calls'),
        b('Соберите: «Ты придёшь?»', 'Will you come?', 'Do are')
      ]
    },
    {
      group: 'future', name: 'Future Continuous', ru: 'Будущее длительное', f: 'will be + V-ing',
      idea: 'Действие будет идти, будет в процессе в определённый момент в будущем.',
      use: [
        ['Процесс в момент в будущем', 'This time tomorrow I will be flying to Tokyo.', 'Завтра в это время я буду лететь в Токио.'],
        ['Вежливый вопрос о планах', 'Will you be using your car tonight?', 'Ты будешь пользоваться машиной вечером?'],
        ['Произойдёт само собой, по ходу дел', 'I will be passing the shop anyway.', 'Я всё равно буду проходить мимо магазина.']
      ],
      form: [
        ['+', 'I / you / he / she / we / they will be working'],
        ['−', "I won't be working"],
        ['?', 'Will you be working?']
      ],
      markers: 'at this time tomorrow, at six o\'clock tomorrow, all day tomorrow, this time next week',
      ex: [
        ["Don't call at eight. We will be having dinner.", 'Не звони в восемь: мы будем ужинать.'],
        ['She will be working all day tomorrow.', 'Завтра она будет работать весь день.'],
        ["They won't be sleeping at midnight.", 'В полночь они не будут спать.'],
        ['What will you be doing at five?', 'Что ты будешь делать в пять?'],
        ['I will be waiting for you.', 'Я буду ждать тебя.']
      ],
      tip: 'Сравните: I will call at six — позвоню в шесть (разовое действие); I will be working at six — в шесть буду в процессе работы.',
      tasks: [
        c('This time tomorrow I ___ to Tokyo.', ['will fly', 'will be flying', 'am fly', 'fly'], 1),
        c("Don't call at eight. We ___ dinner.", ['will having', 'will be having', 'are have', 'had'], 1),
        c('___ you be using your car tonight?', ['Are', 'Will', 'Do', 'Have'], 1),
        c('She will be ___ all day tomorrow.', ['work', 'works', 'working', 'worked'], 2),
        c('Как сказать «Завтра в шесть я буду смотреть футбол»?', ['Tomorrow at six I watch football.', 'Tomorrow at six I will be watching football.', 'Tomorrow at six I am watch football.', 'Tomorrow at six I will watching football.'], 1),
        c('They ___ at midnight. Они не будут спать в полночь.', ["won't be sleeping", "won't sleeping", "don't be sleeping", "aren't be sleeping"], 0),
        b('Соберите: «Я буду ждать тебя»', 'I will be waiting for you', 'am wait'),
        b('Соберите: «Что ты будешь делать в пять?»', 'What will you be doing at five?', 'are do')
      ]
    },
    {
      group: 'future', name: 'Future Perfect', ru: 'Будущее совершённое', f: 'will have + V3',
      idea: 'Действие закончится к определённому моменту в будущем.',
      use: [
        ['Закончится к моменту в будущем', 'I will have finished the report by Friday.', 'Я закончу отчёт к пятнице.'],
        ['Итог к моменту в будущем', 'By next year I will have saved enough money.', 'К следующему году я накоплю достаточно денег.']
      ],
      form: [
        ['+', 'I / you / he / she / we / they will have worked'],
        ['−', "I won't have worked"],
        ['?', 'Will you have worked?']
      ],
      markers: 'by Friday, by then, by the time, by the end of the year, before',
      ex: [
        ['By the time you arrive, we will have cooked dinner.', 'К твоему приходу мы приготовим ужин.'],
        ['Will you have read the book by Monday?', 'Ты прочитаешь книгу к понедельнику?'],
        ["She won't have finished by six.", 'К шести она не закончит.'],
        ['They will have left by then.', 'К тому времени они уже уйдут.'],
        ['I will have done it before you come back.', 'Я сделаю это до того, как ты вернёшься.']
      ],
      tip: 'Главный сигнал — by + время: by Friday, by six o\'clock, by the end of the month (к пятнице, к шести, к концу месяца).',
      tasks: [
        c('I ___ the report by Friday.', ['will finish already', 'will have finished', 'have finished', 'am finish'], 1),
        c('By the time you arrive, we ___ dinner.', ['will have cooked', 'have cooked', 'cooked', 'will cooking'], 0),
        c('___ you have read the book by Monday?', ['Have', 'Do', 'Will', 'Are'], 2),
        c("She won't have finished ___ six o'clock.", ['until', 'by', 'since', 'for'], 1),
        c('Как сказать «К концу года я накоплю денег»?', ['By the end of the year I will have saved money.', 'By the end of the year I save money.', 'By the end of the year I have saved money.', 'By the end of the year I will saving money.'], 0),
        c('Выберите правильный вариант:', ['By Monday I will have finish it.', 'By Monday I will have finished it.', 'By Monday I will finished it.', 'By Monday I have will finished it.'], 1),
        b('Соберите: «К шести я закончу»', 'I will have finished by six', 'has until'),
        b('Соберите: «К тому времени они уйдут»', 'They will have left by then', 'has leave')
      ]
    },
    {
      group: 'future', name: 'Future Perfect Continuous', ru: 'Будущее совершённое длительное', f: 'will have been + V-ing',
      idea: 'К моменту в будущем действие будет длиться уже какое-то время.',
      use: [
        ['Сколько будет длиться к моменту в будущем', 'By June I will have been working here for five years.', 'В июне будет пять лет, как я здесь работаю.'],
        ['Объясняет будущее состояние', 'She will be tired because she will have been travelling all day.', 'Она будет уставшей, ведь проведёт весь день в дороге.']
      ],
      form: [
        ['+', 'I / you / he / she / we / they will have been working'],
        ['−', "I won't have been working"],
        ['?', 'Will you have been working? · How long will you have been working?']
      ],
      markers: 'for + период, by + момент, by the time',
      ex: [
        ['Next month we will have been living in this city for ten years.', 'В следующем месяце будет десять лет, как мы живём в этом городе.'],
        ['By the time he arrives, I will have been waiting for two hours.', 'Когда он приедет, я буду ждать уже два часа.'],
        ['How long will you have been studying by then?', 'Сколько ты будешь учиться к тому времени?'],
        ['By May I will have been learning English for a year.', 'В мае будет год, как я учу английский.'],
        ['They will have been working for three hours by noon.', 'К полудню они будут работать уже три часа.']
      ],
      tip: 'Самое редкое из двенадцати времён. В разговоре его часто заменяют более простыми фразами, но в текстах и на экзаменах оно встречается.',
      tasks: [
        c('By June I ___ here for five years.', ['will work', 'will have been working', 'have been working', 'will be work'], 1),
        c('By the time he arrives, I will have been waiting ___ two hours.', ['since', 'for', 'by', 'during'], 1),
        c('Next month we ___ in this city for ten years.', ['will have been living', 'have been living', 'will live', 'are living'], 0),
        c('How long ___ you have been studying by then?', ['have', 'do', 'will', 'are'], 2),
        c('Выберите правильный вариант:', ['I will have been work here for a year.', 'I will have been working here for a year.', 'I will be have working here for a year.', 'I have will been working here for a year.'], 1),
        c('She will be tired because she ___ all day.', ['will have been travelling', 'has been travelling', 'travels', 'will travelling'], 0),
        b('Соберите: «В мае будет год, как я учу английский»', 'By May I will have been learning English for a year', 'has since'),
        b('Соберите: «Они будут работать уже три часа»', 'They will have been working for three hours', 'has since')
      ]
    },

    /* ===== Ещё о будущем ===== */
    {
      group: 'more', name: 'Be going to', ru: 'Собираюсь, планирую', f: 'am / is / are going to + V',
      idea: 'План или намерение, о котором решили заранее, и предсказание по тому, что видно уже сейчас.',
      use: [
        ['Заранее решённый план', 'I am going to visit my grandmother this weekend.', 'В выходные я собираюсь навестить бабушку.'],
        ['Предсказание по признакам', 'Look at those clouds! It is going to rain.', 'Посмотри на тучи! Сейчас пойдёт дождь.'],
        ['Going to или will', "The phone is ringing. I'll answer it.", 'Телефон звонит. Я отвечу (решил прямо сейчас — will).']
      ],
      form: [
        ['+', 'I am going to work · she is going to work · they are going to work'],
        ['−', "I'm not going to work · he isn't going to work"],
        ['?', 'Are you going to work? · Is she going to work?']
      ],
      markers: "tonight, this weekend, next year, Look!, I've decided",
      ex: [
        ['We are going to buy a new flat.', 'Мы собираемся купить новую квартиру.'],
        ['Are you going to watch the match?', 'Ты будешь смотреть матч?'],
        ["She isn't going to come.", 'Она не собирается приходить.'],
        ['What are you going to do?', 'Что ты собираешься делать?'],
        ['He is going to be a doctor.', 'Он собирается стать врачом.']
      ],
      tip: 'Will — решение в момент речи, going to — решение уже было. В разговоре going to часто звучит как gonna, но на письме пишется полностью.',
      tasks: [
        c('Look at those clouds! It ___ rain.', ['will', 'is going to', 'goes to', 'is raining'], 1),
        c('I have decided. I ___ learn Japanese.', ['will', 'am going to', 'go to', 'going to'], 1),
        c('___ you going to watch the match?', ['Do', 'Will', 'Are', 'Is'], 2),
        c('The phone is ringing. Что ответить?', ["I'll answer it.", "I'm going answer it.", 'I answer it.', 'I answered it.'], 0),
        c('She ___ come. Она не собирается приходить.', ["isn't going to", "won't going to", "doesn't going to", 'not going to'], 0),
        c('We have saved money. We ___ buy a car.', ['are going to', 'will be', 'go to', 'going'], 0),
        b('Соберите: «Я собираюсь купить новый телефон»', 'I am going to buy a new phone', 'will goes'),
        b('Соберите: «Что ты собираешься делать?»', 'What are you going to do?', 'will is')
      ]
    },
    {
      group: 'more', name: 'Present для будущего', ru: 'Договорённости и расписания', f: 'am / is / are + V-ing · V / V+s',
      idea: 'Настоящие времена тоже говорят о будущем: Present Continuous — о договорённостях, Present Simple — о расписаниях.',
      use: [
        ['Договорённость: есть время, место, билеты', 'I am meeting Anna at six tomorrow.', 'Завтра в шесть я встречаюсь с Анной.'],
        ['Расписание и программа', 'The train leaves at seven.', 'Поезд отправляется в семь.'],
        ['После when, if, as soon as', 'Call me as soon as you arrive.', 'Позвони мне, как только приедешь.']
      ],
      form: [
        ['+', 'Договорённость: am / is / are + V-ing · Расписание: V / V+s'],
        ['−', "I'm not meeting him tomorrow · The bus doesn't stop here on Sundays"],
        ['?', 'What are you doing tonight? · When does the film start?']
      ],
      markers: 'tomorrow, tonight, on Friday, next week, at seven',
      ex: [
        ['We are flying to Tokyo on Friday.', 'В пятницу мы летим в Токио.'],
        ['The lesson starts at nine tomorrow.', 'Завтра урок начинается в девять.'],
        ['What are you doing tonight?', 'Что ты делаешь сегодня вечером?'],
        ['When does the film start?', 'Когда начинается фильм?'],
        ['If it rains tomorrow, we will stay at home.', 'Если завтра будет дождь, мы останемся дома.']
      ],
      tip: "Три оттенка: I'm meeting Anna — уже договорились; I'm going to meet Anna — собираюсь; I'll meet Anna — решил прямо сейчас.",
      tasks: [
        c('The train ___ at seven tomorrow morning.', ['leaves', 'is leave', 'will leaving', 'leave'], 0),
        c('I ___ Anna at six tomorrow. Мы уже договорились.', ['meet', 'am meeting', 'will be meet', 'met'], 1),
        c('Call me as soon as you ___.', ['will arrive', 'arrive', 'arrived', 'are arrive'], 1),
        c('The film ___ at nine.', ['start', 'starts', 'is start', 'starting'], 1),
        c('What ___ you doing tonight? Какие у тебя планы на вечер?', ['do', 'are', 'will', 'did'], 1),
        c('If it ___ tomorrow, we will stay at home.', ['will rain', 'rains', 'rained', 'is rain'], 1),
        b('Соберите: «Мы летим в Токио в пятницу»', 'We are flying to Tokyo on Friday', 'fly at'),
        b('Соберите: «Урок начинается в девять»', 'The lesson starts at nine', 'start on')
      ]
    },
    {
      group: 'more', name: 'Be about to', ru: 'Вот-вот, сейчас', f: 'am / is / are about to + V',
      idea: 'Действие произойдёт прямо сейчас, через мгновение.',
      use: [
        ['Вот-вот случится', 'Hurry up! The train is about to leave.', 'Быстрее! Поезд вот-вот уйдёт.'],
        ['В прошлом: «как раз собирался»', 'I was about to call you.', 'Я как раз собирался тебе позвонить.']
      ],
      form: [
        ['+', 'I am about to leave · she is about to leave · they are about to leave'],
        ['−', "I'm not about to leave (часто значит «и не подумаю»)"],
        ['?', 'Is it about to start?']
      ],
      markers: 'Hurry up!, any minute, just',
      ex: [
        ['The film is about to start.', 'Фильм вот-вот начнётся.'],
        ['Is it about to rain?', 'Сейчас пойдёт дождь?'],
        ['We are about to have dinner.', 'Мы как раз садимся ужинать.'],
        ['The shop is about to close.', 'Магазин вот-вот закроется.'],
        ['She was about to leave when I came.', 'Она как раз собиралась уходить, когда я пришёл.']
      ],
      tip: 'Be about to не сочетается с указанием времени: не говорят about to leave tomorrow. Для этого есть going to или Present Continuous.',
      tasks: [
        c('Hurry up! The train ___ leave.', ['is about to', 'will about', 'about to', 'is about'], 0),
        c('I was ___ call you when you called me.', ['about to', 'going', 'about', 'will'], 0),
        c('Как сказать «Фильм вот-вот начнётся»?', ['The film is about to start.', 'The film about to start.', 'The film will about start.', 'The film is about start.'], 0),
        c('We ___ about to have dinner.', ['is', 'are', 'am', 'be'], 1),
        c('Выберите правильный вариант:', ['The shop is about to close.', 'The shop is about to closing.', 'The shop about closes.', 'The shop is about close.'], 0),
        c('___ it about to rain?', ['Does', 'Is', 'Will', 'Are'], 1),
        b('Соберите: «Я как раз собирался уходить»', 'I was about to leave', 'am going'),
        b('Соберите: «Урок вот-вот закончится»', 'The lesson is about to end', 'are will')
      ]
    },
    {
      group: 'more', name: 'Future in the Past', ru: 'Будущее в прошедшем', f: 'would + V · was / were going to + V',
      idea: 'Будущее, если смотреть на него из прошлого: «сказал, что придёт», «собирался позвонить».',
      use: [
        ['Would вместо will после said, thought, knew', 'He said he would call me.', 'Он сказал, что позвонит мне.'],
        ['Was going to — план в прошлом, часто несбывшийся', 'I was going to call you, but I forgot.', 'Я собирался тебе позвонить, но забыл.']
      ],
      form: [
        ['+', 'would work · was / were going to work'],
        ['−', "wouldn't work · wasn't going to work"],
        ['?', 'Would he work? · Were you going to work?']
      ],
      markers: 'said, thought, knew, hoped, promised, but',
      ex: [
        ['I knew you would come.', 'Я знал, что ты придёшь.'],
        ['We were going to go to the sea, but it rained.', 'Мы собирались на море, но пошёл дождь.'],
        ["She promised she wouldn't be late.", 'Она обещала, что не опоздает.'],
        ['I thought it would be easy.', 'Я думал, что это будет легко.'],
        ['Were you going to tell me?', 'Ты собирался мне сказать?']
      ],
      tip: 'По-русски говорим «Он сказал, что позвонит» (будущее), а по-английски после said в прошедшем will превращается в would: He said he would call.',
      tasks: [
        c('He said he ___ me.', ['will call', 'would call', 'calls', 'is calling'], 1),
        c('I ___ call you, but I forgot.', ['was going to', 'am going to', 'will', 'would be'], 0),
        c('I knew you ___ come.', ['will', 'would', 'are', 'did'], 1),
        c('She promised she ___ be late.', ["won't", "wouldn't", "doesn't", "isn't"], 1),
        c('We ___ going to go to the sea, but it rained.', ['was', 'were', 'are', 'will'], 1),
        c('Как сказать «Я думал, что ты придёшь»?', ['I thought you will come.', 'I thought you would come.', 'I think you would come.', 'I thought you come.'], 1),
        b('Соберите: «Она сказала, что поможет»', 'She said she would help', 'will helps'),
        b('Соберите: «Я собирался тебе написать»', 'I was going to write to you', 'am will')
      ]
    }
  ];

  window.KITSUNE_TENSES = { groups: groups, tenses: tenses };
})();

/* Произношение слов раздела «Времена» (IPA, британский вариант) для транскрипции */
window.KitsuneEn && window.KitsuneEn.add({
  'about': 'əˈbaʊt', 'after': 'ˈɑːftə', 'ago': 'əˈɡəʊ', 'all': 'ɔːl', 'answer': 'ˈɑːnsə', 'answered': 'ˈɑːnsəd',
  'anyway': 'ˈeniweɪ', 'arrive': 'əˈraɪv', 'arrives': 'əˈraɪvz', 'as': 'æz', 'ate': 'et', 'back': 'bæk',
  'bag': 'bæɡ', 'because': 'bɪˈkɒz', 'before': 'bɪˈfɔː', 'being': 'ˈbiːɪŋ', 'boils': 'bɔɪlz', 'bought': 'bɔːt',
  'but': 'bʌt', 'call': 'kɔːl', 'called': 'kɔːld', 'calling': 'ˈkɔːlɪŋ', 'calls': 'kɔːlz', 'came': 'keɪm',
  'car': 'kɑː', 'children': 'ˈtʃɪldrən', 'city': 'ˈsɪti', 'close': 'kləʊz', 'closes': 'ˈkləʊzɪz',
  'closing': 'ˈkləʊzɪŋ', 'clouds': 'klaʊdz', 'come': 'kʌm', 'cooked': 'kʊkt', 'cooking': 'ˈkʊkɪŋ',
  'crying': 'ˈkraɪɪŋ', 'cups': 'kʌps', 'day': 'deɪ', 'decided': 'dɪˈsaɪdɪd', 'degrees': 'dɪˈɡriːz',
  'did': 'dɪd', 'dinner': 'ˈdɪnə', 'do': 'duː', "doesn't": 'ˈdʌznt', 'doing': 'ˈduːɪŋ', 'done': 'dʌn',
  'drank': 'dræŋk', 'drink': 'drɪŋk', 'drinking': 'ˈdrɪŋkɪŋ', 'drinks': 'drɪŋks', 'drunk': 'drʌŋk',
  'east': 'iːst', 'easy': 'ˈiːzi', 'eaten': 'ˈiːtn', 'eats': 'iːts', 'eight': 'eɪt', 'end': 'end',
  'english': 'ˈɪŋɡlɪʃ', 'enough': 'ɪˈnʌf', 'evening': 'ˈiːvnɪŋ', 'every': 'ˈevri', 'exam': 'ɪɡˈzæm',
  'eyes': 'aɪz', 'finish': 'ˈfɪnɪʃ', 'finished': 'ˈfɪnɪʃt', 'five': 'faɪv', 'flat': 'flæt', 'fly': 'flaɪ',
  'flying': 'ˈflaɪɪŋ', 'football': 'ˈfʊtbɔːl', 'forgot': 'fəˈɡɒt', 'friday': 'ˈfraɪdeɪ', 'garden': 'ˈɡɑːdn',
  'get': 'ɡet', 'gets': 'ɡets', 'getting': 'ˈɡetɪŋ', 'goes': 'ɡəʊz', 'got': 'ɡɒt',
  'grandmother': 'ˈɡrænmʌðə', 'great': 'ɡreɪt', 'ground': 'ɡraʊnd', "hadn't": 'ˈhædnt', "hasn't": 'ˈhæznt',
  'haved': 'hævd', "haven't": 'ˈhævnt', 'he': 'hiː', 'help': 'help', 'helped': 'helpt', 'helping': 'ˈhelpɪŋ',
  'helps': 'helps', 'her': 'hɜː', 'him': 'hɪm', 'his': 'hɪz', 'homework': 'ˈhəʊmwɜːk', 'hour': 'ˈaʊə',
  'hours': 'ˈaʊəz', 'hundred': 'ˈhʌndrəd', 'hurry': 'ˈhʌri', "i'll": 'aɪl', "isn't": 'ˈɪznt',
  'japanese': 'ˌdʒæpəˈniːz', 'june': 'dʒuːn', 'just': 'dʒʌst', 'keys': 'kiːz', 'knew': 'njuː', 'know': 'nəʊ',
  'knowing': 'ˈnəʊɪŋ', 'known': 'nəʊn', 'last': 'lɑːst', 'lately': 'ˈleɪtli', 'learn': 'lɜːn',
  'learned': 'lɜːnd', 'learning': 'ˈlɜːnɪŋ', 'leave': 'liːv', 'leaves': 'liːvz', 'leaving': 'ˈliːvɪŋ',
  'left': 'left', 'lesson': 'ˈlesn', 'listened': 'ˈlɪsnd', 'listening': 'ˈlɪsnɪŋ', 'live': 'lɪv',
  'lives': 'lɪvz', 'living': 'ˈlɪvɪŋ', 'london': 'ˈlʌndən', 'long': 'lɒŋ', 'look': 'lʊk', 'lose': 'luːz',
  'loses': 'ˈluːzɪz', 'losing': 'ˈluːzɪŋ', 'lost': 'lɒst', 'match': 'mætʃ', 'may': 'meɪ', 'meat': 'miːt',
  'midnight': 'ˈmɪdnaɪt', 'moment': 'ˈməʊmənt', 'monday': 'ˈmʌndeɪ', 'month': 'mʌnθ', 'morning': 'ˈmɔːnɪŋ',
  'moscow': 'ˈmɒskəʊ', 'moved': 'muːvd', 'new': 'njuː', 'next': 'nekst', 'night': 'naɪt', 'nine': 'naɪn',
  'noon': 'nuːn', 'now': 'naʊ', "o'clock": 'əˈklɒk', 'opens': 'ˈəʊpənz', 'parents': 'ˈpeərənts',
  'paris': 'ˈpærɪs', 'party': 'ˈpɑːti', 'pass': 'pɑːs', 'passing': 'ˈpɑːsɪŋ', 'play': 'pleɪ',
  'playing': 'ˈpleɪɪŋ', 'plays': 'pleɪz', 'probably': 'ˈprɒbəbli', 'promise': 'ˈprɒmɪs',
  'promised': 'ˈprɒmɪst', 'rained': 'reɪnd', 'raining': 'ˈreɪnɪŋ', 'read': 'red', 'reading': 'ˈriːdɪŋ',
  'red': 'red', 'report': 'rɪˈpɔːt', 'right': 'raɪt', 'ringing': 'ˈrɪŋɪŋ', 'rise': 'raɪz', 'rises': 'ˈraɪzɪz',
  'rising': 'ˈraɪzɪŋ', 'rose': 'rəʊz', 'running': 'ˈrʌnɪŋ', 'runs': 'rʌnz', 'said': 'sed', 'save': 'seɪv',
  'saved': 'seɪvd', 'saving': 'ˈseɪvɪŋ', 'saw': 'sɔː', 'school': 'skuːl', 'sea': 'siː', 'see': 'siː',
  'seeing': 'ˈsiːɪŋ', 'seen': 'siːn', 'seven': 'ˈsevn', 'six': 'sɪks', 'sleeping': 'ˈsliːpɪŋ',
  'slept': 'slept', 'snowed': 'snəʊd', 'snowing': 'ˈsnəʊɪŋ', 'so': 'səʊ', 'soon': 'suːn', 'speak': 'spiːk',
  'spring': 'sprɪŋ', 'starting': 'ˈstɑːtɪŋ', 'studied': 'ˈstʌdid', 'study': 'ˈstʌdi', 'studying': 'ˈstʌdiɪŋ',
  'summer': 'ˈsʌmə', 'sure': 'ʃɔː', 'talking': 'ˈtɔːkɪŋ', 'tell': 'tel', 'ten': 'ten', 'tennis': 'ˈtenɪs',
  'they': 'ðeɪ', 'think': 'θɪŋk', 'thirty': 'ˈθɜːti', 'those': 'ðəʊz', 'thought': 'θɔːt', 'three': 'θriː',
  'today': 'təˈdeɪ', 'tokyo': 'ˈtəʊkiəʊ', 'tom': 'tɒm', 'tonight': 'təˈnaɪt', 'train': 'treɪn',
  'travelling': 'ˈtrævəlɪŋ', 'travels': 'ˈtrævlz', 'trip': 'trɪp', 'tv': 'ˌtiːˈviː', 'until': 'ənˈtɪl',
  'up': 'ʌp', 'using': 'ˈjuːzɪŋ', 'usually': 'ˈjuːʒuəli', 'visit': 'ˈvɪzɪt', 'visited': 'ˈvɪzɪtɪd',
  'wait': 'weɪt', 'waited': 'ˈweɪtɪd', 'waiting': 'ˈweɪtɪŋ', 'walked': 'wɔːkt', 'walking': 'ˈwɔːkɪŋ',
  "wasn't": 'ˈwɒznt', 'watch': 'wɒtʃ', 'watching': 'ˈwɒtʃɪŋ', 'week': 'wiːk', 'weekend': 'ˌwiːkˈend',
  'well': 'wel', "weren't": 'wɜːnt', 'wet': 'wet', 'what': 'wɒt', 'while': 'waɪl', "willn't": 'ˈwɪlnt',
  'with': 'wɪð', 'work': 'wɜːk', 'worked': 'wɜːkt', 'working': 'ˈwɜːkɪŋ', 'works': 'wɜːks',
  "wouldn't": 'ˈwʊdnt', 'write': 'raɪt', 'writes': 'raɪts', 'writing': 'ˈraɪtɪŋ', 'year': 'jɪə',
  'years': 'jɪəz', 'yet': 'jet', 'your': 'jɔː'
});
