import type { Topic } from "./types";

export const topics: Topic[] = [
  // ───────────────────────────── 1
  {
    id: "impersonal-reporting",
    n: 1,
    color: "#2563eb",
    en: "Impersonal Reporting Structures",
    ru: "Безличные конструкции: «говорят, что…»",
    short: "It is said that… / He is said to…",
    lead: "Используются, когда мы передаём информацию, мнение или слух и не называем, кто именно это сказал. Типичны для новостей, статей и IELTS Writing.",
    sections: [
      {
        title: "Глаголы",
        blocks: [
          { type: "text", text: "say, believe, think, know, report, expect, consider, claim, understand, estimate, allege, rumour. Все они здесь стоят в **пассиве**." },
        ],
      },
      {
        title: "Способ 1. It + пассив + that",
        blocks: [
          { type: "formula", text: "**It** + is / was + **V3** (said, believed…) + **that** + полное предложение" },
          {
            type: "examples",
            items: [
              { en: "**It is said that** he lives in Paris.", ru: "Говорят, что он живёт в Париже." },
              { en: "**It was reported that** the minister had resigned.", ru: "Сообщалось, что министр ушёл в отставку." },
              { en: "**It is expected that** prices will rise.", ru: "Ожидается, что цены вырастут." },
            ],
          },
        ],
      },
      {
        title: "Способ 2. Подлежащее + пассив + to-инфинитив",
        blocks: [
          { type: "formula", text: "Подлежащее + is / was + **V3** + **to**-инфинитив" },
          { type: "text", text: "Форма инфинитива показывает, **когда** произошло действие относительно момента «говорят / считают»." },
          {
            type: "table",
            head: ["Когда", "Форма", "Пример"],
            rows: [
              ["Одновременно (факт, состояние)", "`to + V`", "He is said **to live** in Paris.\nГоворят, что он живёт в Париже."],
              ["Происходит прямо сейчас", "`to be + V-ing`", "She is believed **to be working** on a new novel.\nСчитается, что она сейчас работает над новым романом."],
              ["Раньше (уже произошло)", "`to have + V3`", "He is said **to have left** the country.\nГоворят, что он уехал из страны."],
              ["Началось раньше и длилось", "`to have been + V-ing`", "They are thought **to have been living** there for years.\nСчитается, что они жили там годами."],
              ["Пассив, раньше", "`to have been + V3`", "The painting is believed **to have been stolen** in 1990.\nСчитается, что картину украли в 1990 году."],
            ],
          },
          { type: "note", title: "Важно", text: "Время глагола-сообщения ставим в be: **is said** (сейчас говорят) / **was said** (тогда говорили). После expect простой инфинитив обычно означает будущее: The bridge is expected **to open** next year." },
        ],
      },
      {
        title: "Способ 3. There + пассив + to be",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "**There is said to be** a secret tunnel under the castle.", ru: "Говорят, что под замком есть секретный туннель." },
              { en: "**There are thought to have been** over 1,000 people at the concert.", ru: "Считается, что на концерте было более 1000 человек." },
            ],
          },
        ],
      },
      {
        title: "Как перефразировать",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "It is said that the company is losing money. → The company **is said to be losing** money." },
              { en: "It was believed that the ship had sunk. → The ship **was believed to have sunk**." },
            ],
          },
        ],
      },
      {
        title: "Типичные ошибки",
        blocks: [
          {
            type: "mistakes",
            items: [
              ["He is said that he is rich.", "It is said that he is rich. / He is said to be rich."],
              ["She is believed to leave yesterday.", "She is believed to have left yesterday."],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "People think the thieves escaped through the window. → The thieves ___ through the window.", options: ["are thought to escape", "are thought to have escaped", "are thought escaping", "is thought that they escaped"], answer: 1, explain: "Побег уже произошёл, поэтому нужен to have + V3." },
      { q: "The president ___ China at the moment.", options: ["is reported to visit", "is reported visiting", "is reported to be visiting", "reports to be visiting"], answer: 2, explain: "Действие идёт прямо сейчас, поэтому нужен to be + V-ing." },
      { q: "___ that the company will close next year.", options: ["The company is expected", "It is expected", "It expects", "There is expected"], answer: 1, explain: "После that идёт полное предложение, значит, начинаем с It is expected." },
      { q: "There ___ over 1,000 people at the concert last night.", options: ["are thought to be", "is thought to have been", "are thought to have been", "thought to have been"], answer: 2, explain: "Речь о прошлом, а people во множественном числе: are thought to have been." },
      { q: "The painting is believed ___ in 1990.", options: ["to steal", "to have been stolen", "to be stolen", "to have stolen"], answer: 1, explain: "Картину украли (пассив), и это было раньше: to have been + V3." },
    ],
  },

  // ───────────────────────────── 2
  {
    id: "causatives",
    n: 2,
    color: "#16a34a",
    en: "Causatives",
    ru: "Каузатив: сделать чужими руками",
    short: "have something done · get someone to do",
    lead: "Показывает, что действие выполняет не сам человек, а кто-то другой: по нашей просьбе, за деньги, потому что мы уговорили или заставили. Иногда это просто то, что с нами случилось.",
    sections: [
      {
        title: "have / get + объект + V3",
        blocks: [
          { type: "formula", text: "**have / get** + something + **V3**  →  кто-то делает это для нас" },
          {
            type: "examples",
            items: [
              { en: "I **had my hair cut** yesterday.", ru: "Я вчера подстригся (меня подстригли в парикмахерской)." },
              { en: "We're **getting the kitchen painted** next week.", ru: "На следующей неделе нам покрасят кухню." },
              { en: "Have you **had your eyes tested** recently?", ru: "Ты недавно проверял зрение?" },
              { en: "She **had her phone stolen** on the bus.", ru: "У неё украли телефон в автобусе (неприятность, которая с ней случилась)." },
            ],
          },
          { type: "note", title: "get = have", text: "По смыслу get и have одинаковы, но get звучит разговорнее. Время меняется только у have / get: I **have** it done · I **had** it done · I'm **having** it done · I've **had** it done · I'll **have** it done." },
          {
            type: "cards",
            items: [
              { title: "I cut my hair.", text: "Я подстриг себя сам." },
              { title: "I had my hair cut.", text: "Меня подстриг кто-то другой." },
            ],
          },
        ],
      },
      {
        title: "Когда важно, КТО делает",
        blocks: [
          {
            type: "table",
            head: ["Структура", "Смысл", "Пример"],
            rows: [
              ["`have + person + V`", "поручить (обычно это чья-то работа)", "I **had the mechanic check** the brakes.\nЯ попросил механика проверить тормоза."],
              ["`get + person + to V`", "уговорить, убедить", "I **got my brother to help** me.\nЯ уговорил брата помочь мне."],
              ["`make + person + V`", "заставить", "My boss **made me stay** late.\nНачальник заставил меня задержаться."],
              ["`let + person + V`", "разрешить", "My parents **let me go** to the party.\nРодители разрешили мне пойти на вечеринку."],
              ["`get + object + V-ing`", "запустить, привести в движение", "I finally **got the old car going**.\nЯ наконец завёл старую машину."],
            ],
          },
          { type: "note", title: "Пассив", text: "После make в пассиве появляется to: I **was made to stay** late. У let пассива нет, вместо него используем be allowed to: I **was allowed to** go." },
        ],
      },
      {
        title: "Типичные ошибки",
        blocks: [
          {
            type: "mistakes",
            items: [
              ["I got my brother help me.", "I got my brother to help me."],
              ["I had the mechanic to check the brakes.", "I had the mechanic check the brakes."],
              ["I was made stay late.", "I was made to stay late."],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "My hair is too long. I'm going to the hairdresser's to ___.", options: ["cut my hair", "have cut my hair", "have my hair cut", "get cut my hair"], answer: 2, explain: "Стрижёт парикмахер, а не я сам: have + object + V3." },
      { q: "I finally got my brother ___ me with the move.", options: ["to help", "help", "helping", "helped"], answer: 0, explain: "get + person + to V: уговорить кого-то." },
      { q: "The teacher had us ___ the essay again.", options: ["to rewrite", "rewriting", "rewritten", "rewrite"], answer: 3, explain: "have + person + V без to." },
      { q: "She ___ on the bus yesterday.", options: ["had her phone stolen", "had stolen her phone", "got stolen her phone", "has her phone stolen"], answer: 0, explain: "Неприятность, которая с ней случилась: had + object + V3. «had stolen her phone» значит, что она сама украла." },
      { q: "I was made ___ for two hours.", options: ["wait", "to wait", "waiting", "waited"], answer: 1, explain: "make в пассиве: be made to V." },
    ],
  },

  // ───────────────────────────── 3
  {
    id: "gerund-infinitive",
    n: 3,
    color: "#ea7a0f",
    en: "Gerund / Infinitive",
    ru: "Герундий или инфинитив",
    short: "-ing · to + V · смена смысла",
    lead: "После одних глаголов идёт -ing, после других to + V, после третьих голый инфинитив. У некоторых глаголов от выбора формы меняется смысл.",
    sections: [
      {
        title: "Четыре группы",
        blocks: [
          {
            type: "cards",
            items: [
              { title: "+ V-ing", text: "enjoy, avoid, mind, finish, suggest, consider, deny, admit, imagine, keep, miss, practise, risk, delay, postpone, can't help, can't stand, give up, put off", example: "I avoid **eating** late." },
              { title: "+ to V", text: "want, decide, hope, plan, agree, refuse, promise, manage, afford, offer, seem, tend, pretend, learn, expect, fail, arrange, threaten, would like", example: "We managed **to finish** on time." },
              { title: "+ объект + to V", text: "ask, tell, want, allow, encourage, persuade, advise, remind, warn, expect, force, invite, teach", example: "She reminded me **to call** him." },
              { title: "+ V без to", text: "модальные (can, must, should…), make / let + объект, had better, would rather", example: "You'd better **leave** now." },
            ],
          },
          { type: "note", title: "help", text: "После help можно и с to, и без: She helped me **(to) move**." },
        ],
      },
      {
        title: "После предлога всегда -ing",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "She's good at **drawing**. I'm interested in **learning** Japanese." },
              { en: "I look forward to **hearing** from you.", ru: "Здесь to — предлог, а не часть инфинитива. Так же: be / get used to, object to, when it comes to, prefer X to Y." },
            ],
          },
        ],
      },
      {
        title: "advise, allow, permit, recommend",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "They don't allow **smoking** here.", ru: "Без объекта ставим -ing." },
              { en: "They don't allow **us to smoke** here.", ru: "С объектом ставим to V." },
            ],
          },
        ],
      },
      {
        title: "see, hear, watch, feel + объект",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "I saw him **cross** the street.", ru: "Видел действие целиком, от начала до конца." },
              { en: "I saw him **crossing** the street.", ru: "Видел часть действия, в процессе." },
            ],
          },
        ],
      },
      {
        title: "Смысл меняется",
        blocks: [
          {
            type: "table",
            head: ["Глагол", "+ V-ing", "+ to V"],
            rows: [
              ["**remember**", "помнить то, что было\nI remember **locking** the door.", "не забыть сделать\nRemember **to lock** the door."],
              ["**forget**", "забыть прошлое событие (обычно never forget)\nI'll never forget **meeting** her.", "забыть сделать\nI forgot **to call** him."],
              ["**stop**", "прекратить делать\nHe stopped **smoking**.", "остановиться, чтобы сделать\nHe stopped **to smoke**."],
              ["**try**", "попробовать как способ\nTry **restarting** the computer.", "стараться, пытаться (трудно)\nI tried **to open** the window, but it was stuck."],
              ["**regret**", "жалеть о сделанном\nI regret **saying** that.", "с сожалением сообщить (формально)\nWe regret **to inform** you that…"],
              ["**mean**", "означать, подразумевать\nThis job means **travelling** a lot.", "намереваться\nI didn't mean **to hurt** you."],
              ["**go on**", "продолжать то же самое\nShe went on **talking**.", "перейти к следующему\nShe went on **to become** a doctor."],
              ["**need**", "нуждается (пассивный смысл)\nThe car needs **washing**.", "нужно сделать (активно)\nI need **to wash** the car."],
            ],
          },
          { type: "note", title: "Почти без разницы", text: "begin, start, continue, like, love, hate, prefer. Но после would like / would love / would prefer / would hate всегда to V: I'd like **to go**." },
        ],
      },
      {
        title: "Типичные ошибки",
        blocks: [
          {
            type: "mistakes",
            items: [
              ["I'm looking forward to see you.", "I'm looking forward to seeing you."],
              ["She suggested me to go.", "She suggested going. / She suggested (that) I (should) go."],
              ["He made me to wait.", "He made me wait."],
              ["I enjoy to read.", "I enjoy reading."],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "I'll never forget ___ the ocean for the first time.", options: ["to see", "see", "seeing", "seen"], answer: 2, explain: "Воспоминание о прошлом событии: forget + -ing." },
      { q: "On the way home we stopped ___ some bread.", options: ["buying", "to buy", "buy", "bought"], answer: 1, explain: "Остановились, чтобы купить: stop + to V." },
      { q: "I look forward to ___ from you.", options: ["hearing", "hear", "heard", "be hearing"], answer: 0, explain: "to здесь предлог, а после предлога идёт -ing." },
      { q: "They don't allow ___ in the building.", options: ["to smoke", "smoke", "smoked", "smoking"], answer: 3, explain: "allow без объекта: allow + -ing. С объектом было бы allow us to smoke." },
      { q: "Did you remember ___ the door when you left?", options: ["locking", "to lock", "lock", "locked"], answer: 1, explain: "Вопрос о том, не забыл ли ты сделать: remember + to V." },
      { q: "The car is dirty. It needs ___.", options: ["to wash", "wash", "washing", "washed"], answer: 2, explain: "need + -ing имеет пассивный смысл: машину нужно помыть. «needs to wash» означало бы, что машина моет сама." },
    ],
  },

  // ───────────────────────────── 4
  {
    id: "comparisons",
    n: 4,
    color: "#7c3aed",
    en: "Modifying Comparisons & Advanced Comparative Forms",
    ru: "Усиление сравнений",
    short: "far better · nowhere near as…as",
    lead: "Чтобы показать, большая разница или маленькая, к сравнительной и превосходной степени добавляют специальные слова.",
    sections: [
      {
        title: "Сравнительная степень",
        blocks: [
          {
            type: "cards",
            items: [
              { title: "Большая разница", text: "much, far, a lot, considerably, significantly, a great deal, way (разг.)", example: "Trains are **much faster** than buses." },
              { title: "Маленькая разница", text: "slightly, a bit, a little, marginally", example: "The blue one is **slightly cheaper**." },
              { title: "Ещё больше, чем ожидали", text: "even", example: "Today is **even hotter** than yesterday." },
            ],
          },
          { type: "note", title: "Нельзя", text: "~~very better~~. Правильно: **much better**. С существительными: **many more** people (исчисляемые), **much more** time (неисчисляемые)." },
        ],
      },
      {
        title: "Превосходная степень",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "It's **by far the best** café in town.", ru: "Это безусловно лучшее кафе в городе. Так же: easily the best." },
              { en: "This is **the very best** pizza I've ever had.", ru: "the very + превосходная степень = самый-самый." },
              { en: "It's **one of the biggest** cities in the world. It's **the second largest** city in the country." },
            ],
          },
        ],
      },
      {
        title: "as … as",
        blocks: [
          {
            type: "table",
            head: ["Выражение", "Смысл", "Пример"],
            rows: [
              ["`just as / every bit as`", "точно так же", "The film was **every bit as good as** the book."],
              ["`almost / nearly as`", "почти так же", "He's **nearly as tall as** his father."],
              ["`not quite as`", "чуть меньше", "It's **not quite as easy as** it looks."],
              ["`nowhere near as / not nearly as / nothing like as`", "гораздо меньше, «и близко нет»", "It's **nowhere near as cold as** last winter."],
              ["`twice / three times / half as`", "во сколько раз", "My new flat is **twice as big as** the old one."],
            ],
          },
        ],
      },
      {
        title: "no less / no more",
        blocks: [
          {
            type: "table",
            head: ["Структура", "Смысл", "Пример"],
            rows: [
              ["`no less + adj + than`", "не менее (= так же, с акцентом)", "Practice is **no less important than** theory."],
              ["`no fewer than / no less than + число`", "целых, аж (подчёркиваем, что много)", "**No fewer than** 500 people applied."],
              ["`no more than + число`", "всего лишь, не больше", "It costs **no more than** $10."],
              ["`no more … than`", "так же «не», как и…", "He is **no more** a doctor **than** I am.\nОн такой же врач, как я, то есть вовсе не врач."],
            ],
          },
        ],
      },
      {
        title: "Двойные сравнения",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "**The more** you read, **the better** your vocabulary gets.", ru: "Чем больше читаешь, тем лучше словарный запас." },
              { en: "It's getting **harder and harder**. **More and more** people work from home.", ru: "Всё труднее и труднее. Всё больше людей работают из дома." },
            ],
          },
        ],
      },
      {
        title: "Типичные ошибки",
        blocks: [
          {
            type: "mistakes",
            items: [
              ["much more people", "many more people"],
              ["He is more taller than me.", "He is much taller than me."],
              ["The more you practise, more fluent you become.", "The more you practise, the more fluent you become."],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "Trains are ___ faster than buses.", options: ["very", "more", "much", "most"], answer: 2, explain: "Перед сравнительной степенью: much / far / a lot. very нельзя." },
      { q: "There are ___ more people here than last year.", options: ["many", "much", "very", "most"], answer: 0, explain: "people исчисляемые, поэтому many more." },
      { q: "It's ___ the best café in town; no other comes close.", options: ["very", "much more", "by far", "far more"], answer: 2, explain: "by far + превосходная степень = безусловно самый." },
      { q: "This year's exam was ___ as difficult as last year's; it was much easier.", options: ["just", "nowhere near", "every bit", "twice"], answer: 1, explain: "nowhere near as … as = гораздо меньше, и близко нет." },
      { q: "The more you practise, ___ you become.", options: ["more confident", "the most confident", "most confident", "the more confident"], answer: 3, explain: "Конструкция the + comparative, the + comparative: the во второй части обязательно." },
      { q: "«No fewer than 500 people applied.» Что это значит?", options: ["Только 500, это мало", "Целых 500, это много", "Меньше 500", "Около 500"], answer: 1, explain: "no fewer than + число подчёркивает, что количество большое." },
    ],
  },

  // ───────────────────────────── 5
  {
    id: "conditionals",
    n: 5,
    color: "#0d9488",
    en: "All Conditional Forms Revision & Other Conditional Forms",
    ru: "Условные предложения",
    short: "все типы · should · were to · otherwise",
    lead: "Сначала повторим все основные типы, потом разберём продвинутые способы выразить условие.",
    sections: [
      {
        title: "Основные типы",
        blocks: [
          {
            type: "table",
            head: ["Тип", "Формула", "Когда", "Пример"],
            rows: [
              ["**Zero**", "`If + Present, Present`", "общие истины, законы", "If you heat ice, it melts."],
              ["**First**", "`If + Present, will + V`", "реальное будущее", "If it rains, we'll stay home."],
              ["**Second**", "`If + Past, would + V`", "нереально сейчас / маловероятно в будущем", "If I had more time, I would learn Chinese."],
              ["**Third**", "`If + Past Perfect, would have + V3`", "нереальное прошлое", "If I had left earlier, I wouldn't have missed the train."],
              ["**Mixed**", "`If + Past Perfect, would + V`", "прошлое условие, результат сейчас", "If I had taken the job, I would be living in London now."],
              ["**Mixed**", "`If + Past, would have + V3`", "постоянное качество, результат в прошлом", "If I weren't so shy, I would have spoken to her."],
            ],
          },
          { type: "note", title: "were / was", text: "В гипотезах для I / he / she / it стандарт **were** (If I were you…), was допустимо в разговоре." },
          { type: "note", title: "will после if", text: "Обычно не ставим: ~~If it will rain~~. Исключение: will как вежливая просьба или готовность: If you'**ll wait** here, I'll get the manager." },
        ],
      },
      {
        title: "Другие способы выразить условие",
        blocks: [
          {
            type: "table",
            head: ["Выражение", "Смысл", "Пример"],
            rows: [
              ["`unless`", "если не", "**Unless** you hurry, you'll be late.\n= If you don't hurry…"],
              ["`as long as / provided (that) / providing / on condition that`", "только при условии, что", "You can borrow my car **as long as** you bring it back by six."],
              ["`even if`", "даже если (результат не изменится)", "**Even if** it rains, the match will go ahead.\nСравни: even though = хотя (это факт): Even though it was raining, we went out."],
              ["`in case`", "на случай, если (предосторожность)", "Take an umbrella **in case** it rains."],
              ["`suppose / supposing / imagine / what if`", "предположим, что…", "**Suppose** you lost your passport, what would you do?"],
              ["`if it weren't for + noun`", "если бы не… (сейчас)", "**If it weren't for** my parents, I couldn't study abroad."],
              ["`if it hadn't been for / but for + noun`", "если бы не… (в прошлом)", "**If it hadn't been for** your help, I would have failed.\nФормально: But for your help, I would have failed."],
              ["`if … should`", "если вдруг (менее вероятно, вежливо)", "**If you should see** Tom, tell him to call me."],
              ["`if … happen to`", "если случайно", "**If you happen to** see Tom, say hi."],
              ["`if … were to`", "гипотетическое будущее (маловероятно)", "**If I were to** lose my job, I'd move back home.\nОбычно не используется с глаголами состояния (know, like)."],
              ["`otherwise`", "иначе, в противном случае", "Hurry up, **otherwise** you'll miss the bus.\nI had to work; otherwise, I would have come."],
            ],
          },
        ],
      },
      {
        title: "Инверсия: без if, формально",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "**Had I known**, I would have helped.", ru: "= If I had known…" },
              { en: "**Were I** you, I would apologise.", ru: "= If I were you…" },
              { en: "**Should you need** any help, please contact us.", ru: "= If you should need…" },
              { en: "**Were the company to** fail, hundreds would lose their jobs.", ru: "= If the company were to fail…" },
            ],
          },
        ],
      },
      {
        title: "Типичные ошибки",
        blocks: [
          {
            type: "mistakes",
            items: [
              ["If I would have known, I would have come.", "If I had known, I would have come."],
              ["Unless you don't hurry, you'll be late.", "Unless you hurry, you'll be late."],
              ["Had I knew, …", "Had I known, …"],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "If I ___ earlier, I wouldn't have missed the train.", options: ["left", "had left", "would leave", "have left"], answer: 1, explain: "Нереальное прошлое, третий тип: If + Past Perfect." },
      { q: "If I had taken that job, I ___ in London now.", options: ["would have lived", "will live", "would be living", "had lived"], answer: 2, explain: "Смешанный тип: условие в прошлом, результат сейчас (now): would + V." },
      { q: "___ you need any help, please contact us.", options: ["Would", "Had", "Were", "Should"], answer: 3, explain: "Инверсия с should = If you should need…" },
      { q: "Take an umbrella ___ it rains.", options: ["in case", "unless", "provided", "even if"], answer: 0, explain: "Мера предосторожности: in case." },
      { q: "___ your help, I would have failed.", options: ["Unless", "In case", "But for", "Provided"], answer: 2, explain: "But for + существительное = если бы не." },
      { q: "Unless you ___, you'll be late.", options: ["don't hurry", "hurry", "will hurry", "hurried"], answer: 1, explain: "unless уже содержит отрицание, второе not не нужно, будущее не ставим." },
    ],
  },

  // ───────────────────────────── 6
  {
    id: "passive-two-objects",
    n: 6,
    color: "#db2777",
    en: "Passive with Two Objects",
    ru: "Пассив с двумя дополнениями",
    short: "She was given a prize",
    lead: "У глаголов give, send, offer, show, teach, tell, lend, pay, award, promise, sell, owe, hand, bring два дополнения: кому (человек) и что (вещь). Поэтому пассив можно построить двумя способами.",
    sections: [
      {
        title: "Два варианта",
        blocks: [
          { type: "formula", text: "Active: They gave **Anna** **a prize**." },
          {
            type: "cards",
            items: [
              { title: "1. Подлежащее — человек", example: "**Anna was given** a prize.", text: "Анне дали приз. Самый частый и естественный вариант." },
              { title: "2. Подлежащее — вещь", example: "**A prize was given to** Anna.", text: "Приз дали Анне. Перед человеком ставим to." },
            ],
          },
          { type: "text", text: "Подлежащим ставим то, о чём идёт речь, то есть тему предложения." },
        ],
      },
      {
        title: "Примеры в разных временах",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "She **was offered** a job at a big IT company.", ru: "Ей предложили работу в крупной IT-компании." },
              { en: "We **were shown** the way to the station.", ru: "Нам показали дорогу до вокзала." },
              { en: "I**'ve been promised** a pay rise.", ru: "Мне пообещали повышение зарплаты." },
              { en: "The students **are being taught** French by a native speaker.", ru: "Студентов учит французскому носитель языка." },
              { en: "She **was awarded** a scholarship.", ru: "Ей присудили стипендию." },
            ],
          },
        ],
      },
      {
        title: "Глаголы с for",
        blocks: [
          { type: "text", text: "С **buy, make, cook, find, get** естественнее, когда подлежащее — вещь, а перед человеком стоит **for**." },
          { type: "examples", items: [{ en: "A cake **was made for** her. A present **was bought for** him." }] },
        ],
      },
      {
        title: "Человек НЕ может быть подлежащим",
        blocks: [
          { type: "text", text: "**explain, describe, suggest, announce, mention, recommend, propose, report, say.** У этих глаголов только один вариант: вещь + to + человек." },
          {
            type: "mistakes",
            items: [
              ["I was explained the rule.", "The rule was explained to me."],
              ["We were suggested a new plan.", "A new plan was suggested to us."],
              ["They were described the problem.", "The problem was described to them."],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "They sent me an invitation. → I ___ an invitation.", options: ["sent", "was sent", "was sent to", "have sent"], answer: 1, explain: "Подлежащее — человек: I was sent an invitation." },
      { q: "Какое предложение правильное?", options: ["I was explained the rule.", "The rule was explained me.", "The rule was explained to me.", "To me was explained the rule."], answer: 2, explain: "С explain человек не может быть подлежащим: вещь + to + человек." },
      { q: "She ___ a scholarship last year.", options: ["was awarded", "awarded", "has awarded", "was awarded to"], answer: 0, explain: "Ей присудили: подлежащее — человек, was awarded + вещь." },
      { q: "A birthday cake was made ___ her.", options: ["to", "by", "with", "for"], answer: 3, explain: "С make, buy, cook, find, get перед человеком ставим for." },
      { q: "A new plan ___ to the team yesterday.", options: ["suggested", "was suggesting", "was suggested", "has suggested"], answer: 2, explain: "Пассив в прошлом: was suggested to + человек." },
    ],
  },

  // ───────────────────────────── 7
  {
    id: "participle-clauses",
    n: 7,
    color: "#1e40af",
    en: "Participle Clauses",
    ru: "Причастные обороты",
    short: "Having finished… · Built in 1890…",
    lead: "Сокращают придаточные с because, when, after, who, which и т.д. Текст становится короче и звучит более письменно. Особенно полезно в эссе.",
    sections: [
      {
        title: "Четыре формы",
        blocks: [
          {
            type: "table",
            head: ["Форма", "Смысл", "Пример"],
            rows: [
              ["`V-ing`", "активный; одновременно или причина", "**Feeling** tired, I went to bed early.\n= Because I felt tired…"],
              ["`V-ing`", "одновременное действие", "**Walking** along the beach, we found a shell.\n= While we were walking…"],
              ["`V3`", "пассивный смысл", "**Built** in 1890, the bridge is still in use.\n= The bridge, which was built in 1890…"],
              ["`Having + V3`", "активное действие закончилось ДО главного", "**Having finished** her homework, she went out.\n= After she had finished…"],
              ["`Having been + V3`", "пассивное действие ДО главного", "**Having been warned** about the traffic, we left early.\n= Because we had been warned…"],
            ],
          },
        ],
      },
      {
        title: "Сокращённые относительные придаточные",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "The man **sitting** next to me was very loud.", ru: "= who was sitting" },
              { en: "Most of the products **sold** here are made locally.", ru: "= which are sold" },
              { en: "Anyone **wanting** to join should register online.", ru: "= who wants" },
            ],
          },
          { type: "note", title: "Нюанс", text: "V-ing не заменяет одно законченное действие в прошлом: The man **who stole** the car was arrested, а не ~~The man stealing the car was arrested~~." },
        ],
      },
      {
        title: "С союзами и отрицанием",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "**After leaving** school, he joined the army. **While waiting** for the bus, I read a book.", ru: "Так же: before, since, when, on, by, without + V-ing." },
              { en: "**Not knowing** what to say, I kept quiet.", ru: "Не зная, что сказать, я промолчал. not ставится перед причастием." },
            ],
          },
        ],
      },
      {
        title: "Главное правило",
        blocks: [
          { type: "note", title: "Подлежащее одно", text: "Подлежащее оборота должно совпадать с подлежащим главного предложения. Иначе получается «висячее причастие», и смысл становится абсурдным." },
          {
            type: "mistakes",
            items: [
              ["Walking into the room, the lights went off.", "As I walked into the room, the lights went off."],
              ["Having finished dinner, the dishes were washed.", "Having finished dinner, we washed the dishes."],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "___ the answer, she stayed silent.", options: ["Knowing not", "Not knowing", "Don't knowing", "Not known"], answer: 1, explain: "Отрицание ставится перед причастием: Not knowing." },
      { q: "___ her homework, she went out with friends.", options: ["Having finished", "Finished", "Have finished", "Being finished"], answer: 0, explain: "Действие закончилось ДО главного: Having + V3." },
      { q: "___ in 1890, the bridge is still in use.", options: ["Building", "Having built", "Built", "Being building"], answer: 2, explain: "Мост построили (пассив): V3." },
      { q: "The man ___ next to me on the train was very loud.", options: ["sits", "was sitting", "who sitting", "sitting"], answer: 3, explain: "Сокращённое придаточное: sitting = who was sitting." },
      { q: "Какое предложение правильное?", options: ["Walking into the room, the lights went off.", "Walking into the room, I noticed that the lights were off.", "Walked into the room, I noticed the lights.", "Having walk into the room, I noticed the lights."], answer: 1, explain: "Подлежащее оборота и главного предложения совпадает: в комнату вошёл я, и заметил тоже я." },
    ],
  },

  // ───────────────────────────── 8
  {
    id: "prepositions-relative",
    n: 8,
    color: "#65a30d",
    en: "Prepositions in Relative Clauses",
    ru: "Предлоги в относительных придаточных",
    short: "to whom · in which · where",
    lead: "Предлог можно поставить в конец (разговорный стиль) или перед whom / which (формальный стиль).",
    sections: [
      {
        title: "Два стиля",
        blocks: [
          {
            type: "cards",
            items: [
              { title: "Неформально: предлог в конце", example: "The man (who / that) I spoke **to** was helpful.", text: "The flat (which / that) we lived in was tiny." },
              { title: "Формально: предлог перед whom / which", example: "The man **to whom** I spoke was helpful.", text: "The flat in which we lived was tiny." },
            ],
          },
          { type: "note", title: "Правило", text: "Сразу после предлога можно поставить только **whom** (люди) или **which** (вещи). Ни who, ни that, ни пропуск слова там невозможны: ~~to who~~, ~~in that~~." },
        ],
      },
      {
        title: "where, when, why вместо «предлог + which»",
        blocks: [
          {
            type: "table",
            head: ["Слово", "Равно", "Пример"],
            rows: [
              ["**where**", "`in / at which`", "the house **where** we lived = the house **in which** we lived = the house we lived **in**"],
              ["**when**", "`on / in which`", "the day **when** we met = the day **on which** we met"],
              ["**why**", "`for which`", "the reason **why** she left = the reason **for which** she left"],
            ],
          },
          { type: "note", title: "Не дублируй предлог", text: "~~the house where we lived in~~. В where предлог уже «спрятан»." },
        ],
      },
      {
        title: "some of whom, most of which…",
        blocks: [
          { type: "text", text: "Количество + **of whom / of which**, только в придаточных с запятой." },
          {
            type: "examples",
            items: [
              { en: "I have two brothers, **both of whom** are doctors.", ru: "У меня два брата, оба врачи." },
              { en: "She bought ten books, **most of which** she has already read.", ru: "Она купила десять книг, большинство из которых уже прочитала." },
              { en: "The students, **none of whom** had been abroad, were very excited.", ru: "Студенты, никто из которых не бывал за границей, были очень взволнованы." },
            ],
          },
        ],
      },
      {
        title: "Фразовые глаголы",
        blocks: [
          { type: "text", text: "У фразовых глаголов частица остаётся с глаголом, вперёд её не переносим." },
          { type: "examples", items: [{ en: "The children (who) she **looks after** are lovely.", ru: "Не ~~after whom she looks~~." }] },
        ],
      },
      {
        title: "Типичные ошибки",
        blocks: [
          {
            type: "mistakes",
            items: [
              ["The girl with who I went…", "The girl with whom I went… / The girl (who) I went with…"],
              ["This is the hotel where we stayed at.", "…where we stayed. / …at which we stayed. / …(which) we stayed at."],
              ["I have two sisters, both of them live in London.", "I have two sisters, both of whom live in London."],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "The man ___ I spoke was very helpful. (формально)", options: ["to who", "to that", "to whom", "whom to"], answer: 2, explain: "После предлога для людей только whom." },
      { q: "This is the house ___ I grew up.", options: ["where", "which", "where in", "in that"], answer: 0, explain: "where = in which. which без предлога и in that невозможны." },
      { q: "I have two brothers, both ___ are doctors.", options: ["of them", "of whom", "of who", "whom"], answer: 1, explain: "Количество + of whom в придаточном с запятой." },
      { q: "The company ___ I work is based in Berlin.", options: ["for that", "which for", "for which", "where for"], answer: 2, explain: "Формально: предлог + which." },
      { q: "The children ___ are lovely.", options: ["after whom she looks", "she looks after", "whom she looks", "after that she looks"], answer: 1, explain: "look after — фразовый глагол, частица остаётся с ним." },
    ],
  },

  // ───────────────────────────── 9
  {
    id: "ever-words-ellipsis",
    n: 9,
    color: "#dc2626",
    en: "Whoever, Whatever… & Ellipsis",
    ru: "Слова на -ever и эллипсис",
    short: "However hard I try… · I'd love to",
    lead: "whoever, whatever, whichever, wherever, whenever, however. У них два значения: «любой, кто / что угодно» и «неважно кто / что / как». Эллипсис — это пропуск слов, которые и так понятны.",
    sections: [
      {
        title: "Значение 1: любой, кто угодно",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "**Whoever** finishes first wins.", ru: "Кто первым закончит, тот и выиграет (= anyone who)." },
              { en: "Eat **whatever** you like. Sit **wherever** you want.", ru: "Ешь что хочешь. Садись куда хочешь." },
              { en: "Call me **whenever** you need help.", ru: "Звони, когда бы ни понадобилась помощь." },
              { en: "Take **whichever** seat you prefer.", ru: "whichever — выбор из ограниченного набора вариантов." },
            ],
          },
        ],
      },
      {
        title: "Значение 2: неважно… (уступка)",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "**Whatever** happens, I'll be there.", ru: "Что бы ни случилось, я буду рядом (= No matter what happens)." },
              { en: "**Wherever** you go, I'll find you.", ru: "Куда бы ты ни пошёл, я тебя найду." },
            ],
          },
          { type: "formula", text: "**However** + прилагательное / наречие + подлежащее + глагол" },
          {
            type: "examples",
            items: [
              { en: "**However hard** I try, I can't remember her name.", ru: "Как бы я ни старался, не могу вспомнить её имя." },
              { en: "**However much** it costs, I'll buy it.", ru: "Сколько бы это ни стоило, я это куплю." },
            ],
          },
          {
            type: "cards",
            items: [
              { title: "However, … (связка)", example: "The plan was good. **However,** it failed.", text: "= однако, но. С запятой." },
              { title: "However + adj (уступка)", example: "**However tired** you are, finish it.", text: "= неважно, насколько." },
            ],
          },
          { type: "note", title: "Без will", text: "После слов на -ever, как и после if, будущее выражаем настоящим временем: Whatever **happens**, а не ~~whatever will happen~~." },
        ],
      },
      {
        title: "Эллипсис: пропуск понятных слов",
        blocks: [
          {
            type: "table",
            head: ["Где", "Пример"],
            rows: [
              ["После вспомогательного / модального глагола", "I can't swim, but my sister **can**.\n\"Have you finished?\" — \"Yes, I have.\""],
              ["Оставляем только **to** от инфинитива", "\"Do you want to come?\" — \"I'd love **to**.\"\nI didn't want to go, but I had to."],
              ["Повтор подлежащего или глагола после and / but / or", "She opened the door and (she) walked in.\nSome went by bus and others (went) by train."],
              ["**so / not** вместо целого предложения", "\"Will it rain?\" — \"I think **so**.\" / \"I hope **not**.\""],
              ["**So / Neither / Nor** + вспомогательный глагол", "\"I love jazz.\" — \"**So do I.**\"\n\"I can't drive.\" — \"Neither can I.\""],
              ["Сравнения", "She's taller than I **am**. He earns more than he **did** last year."],
              ["Разговорная речь", "(Have you) Seen Tom? (It) Sounds good. (I) Told you!"],
            ],
          },
        ],
      },
      {
        title: "Типичные ошибки",
        blocks: [
          {
            type: "mistakes",
            items: [
              ["However I try hard, …", "However hard I try, …"],
              ["\"Do you want to come?\" — \"I'd love.\"", "\"I'd love to.\""],
              ["I don't hope so.", "I hope not."],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "___ happens, I'll be there for you.", options: ["However", "Whatever", "Whichever", "Whoever"], answer: 1, explain: "Whatever happens = No matter what happens." },
      { q: "___ hard I try, I can't remember her name.", options: ["Whatever", "Wherever", "However", "Whenever"], answer: 2, explain: "However + наречие + подлежащее + глагол." },
      { q: "\"Do you want to come?\" — \"I'd love ___.\"", options: ["to", "it", "so", "—"], answer: 0, explain: "Вместо всего инфинитива оставляем только to." },
      { q: "\"Will it rain tomorrow?\" — \"I hope ___.\"", options: ["no", "don't", "not", "so not"], answer: 2, explain: "I hope not, а не ~~I don't hope so~~." },
      { q: "\"I can't drive.\" — \"___ can I.\"", options: ["So", "Either", "Also", "Neither"], answer: 3, explain: "Согласие с отрицанием: Neither / Nor + вспомогательный глагол + подлежащее." },
      { q: "___ finishes first will get a prize.", options: ["Whoever", "Whatever", "However", "Wherever"], answer: 0, explain: "Whoever = anyone who, тот, кто." },
    ],
  },

  // ───────────────────────────── 10
  {
    id: "determiners-quantifiers",
    n: 10,
    color: "#0891b2",
    en: "Determiners & Quantifiers",
    ru: "Определители и квантификаторы",
    short: "each · every · none · a number of",
    lead: "Слова, которые показывают, сколько и какие именно: all, most, some, none, each, every, both, either, neither, much, many, few, a number of…",
    sections: [
      {
        title: "В общем или конкретно",
        blocks: [
          {
            type: "cards",
            items: [
              { title: "В общем: без of", example: "**Most people** like music.", text: "all / most / some / many / few + существительное" },
              { title: "Конкретная группа: of + the / my / these / them", example: "**Most of the people** at the party were students.", text: "Нельзя: most of people." },
            ],
          },
          { type: "text", text: "**all:** all the students = all of the students. С местоимением только **all of them** или **they all**." },
        ],
      },
      {
        title: "each или every",
        blocks: [
          {
            type: "table",
            head: ["", "each", "every"],
            rows: [
              ["Смысл", "каждый по отдельности", "все без исключения, как группа"],
              ["Количество", "от 2", "от 3"],
              ["+ of", "**each of** the students", "**every one of** the students\nне ~~every of~~"],
              ["Без существительного", "They **each** got a gift.", "нельзя"],
              ["Пример", "She had a ring on **each hand**.\nРук две, поэтому только each.", "**Every student** passed the exam.\nevery two hours, every other day"],
            ],
          },
        ],
      },
      {
        title: "no, none, both, either, neither",
        blocks: [
          {
            type: "examples",
            items: [
              { en: "There's **no** milk. **No** students came.", ru: "no + существительное" },
              { en: "**None of** my friends came. \"How many?\" — \"**None**.\"", ru: "none — местоимение. После none of + мн. ч. глагол в ед. ч. (формально) или во мн. ч." },
              { en: "**Both** answers are correct.", ru: "оба (из двух) + множественное число" },
              { en: "You can take **either** bus.", ru: "любой из двух + единственное число" },
              { en: "**Neither** answer is correct. **Neither of** my parents speaks English.", ru: "ни один из двух; после neither of + мн. ч. глагол обычно в ед. ч." },
            ],
          },
        ],
      },
      {
        title: "a number of / the number of",
        blocks: [
          {
            type: "cards",
            items: [
              { title: "a number of + plural → глагол мн. ч.", example: "**A number of** students **were** absent.", text: "= несколько, много" },
              { title: "the number of + plural → глагол ед. ч.", example: "**The number of** students **is** growing.", text: "= количество" },
            ],
          },
        ],
      },
      {
        title: "Исчисляемые и неисчисляемые",
        blocks: [
          {
            type: "table",
            head: ["Исчисляемые (books, people)", "Неисчисляемые (money, time)"],
            rows: [
              ["**many**, **few**, **a few**, **fewer**, several", "**much**, **little**, **a little**, **less**"],
              ["**a large number of** people", "**a large amount of** money · **a great deal of** time"],
              ["С любыми: **a lot of / lots of / plenty of / some / any / no**", "С любыми: **a lot of / lots of / plenty of / some / any / no**"],
            ],
          },
          {
            type: "cards",
            items: [
              { title: "few / little = мало (негатив)", example: "**Few** people understood him. **Little** is known about it." },
              { title: "a few / a little = немного (позитив)", example: "I have **a few** friends here. There's **a little** time left." },
            ],
          },
          { type: "note", title: "any", text: "В утвердительном предложении any значит «любой»: Call me **any** time. **Any** child knows that." },
        ],
      },
      {
        title: "Типичные ошибки",
        blocks: [
          {
            type: "mistakes",
            items: [
              ["Most of students passed.", "Most students passed. / Most of the students passed."],
              ["Every of them was late.", "Every one of them / Each of them was late."],
              ["The number of cars are increasing.", "The number of cars is increasing."],
              ["a large amount of people · less people", "a large number of people · fewer people"],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "___ of my friends came; I was completely alone.", options: ["No", "None", "Nothing", "Any"], answer: 1, explain: "none of + the / my… = никто из." },
      { q: "___ students passed the exam.", options: ["Most of", "The most", "Most", "Most the"], answer: 2, explain: "В общем, без the: Most students. Most of требует the / my: most of the students." },
      { q: "She had a ring on ___ hand.", options: ["every", "all", "each", "any"], answer: 2, explain: "Рук две, а every используется от трёх: each hand." },
      { q: "The number of tourists ___ increasing.", options: ["are", "is", "were", "be"], answer: 1, explain: "the number of + мн. ч. → глагол в ед. ч." },
      { q: "There were ___ people than last year.", options: ["less", "little", "few", "fewer"], answer: 3, explain: "people исчисляемые: fewer." },
      { q: "A number of students ___ absent today.", options: ["is", "has been", "are", "was"], answer: 2, explain: "a number of + мн. ч. → глагол во мн. ч." },
    ],
  },
];

export const totalQuestions = topics.reduce((s, t) => s + t.quiz.length, 0);
export const totalExamples = topics.reduce(
  (s, t) =>
    s +
    t.sections.reduce(
      (a, sec) =>
        a +
        sec.blocks.reduce((b, bl) => {
          if (bl.type === "examples") return b + bl.items.length;
          if (bl.type === "table") return b + bl.rows.length;
          if (bl.type === "mistakes") return b + bl.items.length;
          return b;
        }, 0),
      0,
    ),
  0,
);
