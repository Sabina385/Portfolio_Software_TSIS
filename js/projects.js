/* Project data in kk / ru / en. Each project: screens (tabs with screenshots),
   "on screen" notes (look), "under the hood" notes (data) and data entities.
   An entity's s[] lists the screen indexes where it is used. */
window.PROJECTS = [
  {
    id: "movieclub",
    name: "Movie Club",
    url: "https://github.com/Sabina385/Web-Dev_project",
    status: { kk: "Дайын: дизайн + бэкенд", ru: "Готово: дизайн + бэкенд", en: "Done: design + backend" },
    short: { kk: "Фильм таңдау, бағалау және бөлісу орны.", ru: "Место, где выбирают, оценивают и советуют фильмы.", en: "A place to pick, rate and share movies." },
    intro: {
      kk: "Фильмді шексіз айналдырмай таңдауға арналған кино сайты. Қолданушылар іздейді, баға қояды, пікір жазады, «көру тізімін» жүргізеді және достарына фильм ұсынады. Дизайн мен бэкендті мен жасадым.",
      ru: "Сайт о кино, чтобы выбирать фильм без бесконечной прокрутки. Можно искать, ставить оценки, писать отзывы, вести список «посмотреть позже» и советовать фильмы друзьям. Дизайн и бэкенд делала я.",
      en: "A movie website for choosing films without scrolling forever. People search, rate, review, keep a watchlist and send recommendations to friends. I did both the design and the backend."
    },
    meta: [
      [{ kk: "Менің үлесім", ru: "Моя часть", en: "My part" }, { kk: "Дизайн және бэкенд", ru: "Дизайн и бэкенд", en: "Design and backend" }],
      [{ kk: "Ерекшелігі", ru: "Фишка", en: "Standout" }, { kk: "Сұраныс бойынша жылдам іздеу", ru: "Быстрый поиск по запросу", en: "Fast search by user queries" }],
      [{ kk: "Мазмұны", ru: "Контент", en: "Content" }, { kk: "Голливуд және қазақ киносы", ru: "Голливуд и казахстанское кино", en: "Hollywood and Kazakh cinema" }]
    ],
    stack: ["Angular", "TypeScript", "Django REST Framework", "Python"],
    entities: [
      { n: { kk: "Фильмдер", ru: "Фильмы", en: "Movies" }, f: { kk: ["атауы", "жылы", "ұзақтығы", "жанрлар", "рейтинг", "сипаттама"], ru: ["название", "год", "длительность", "жанры", "рейтинг", "описание"], en: ["title", "year", "duration", "genres", "rating", "description"] }, s: [0, 1, 2, 3] },
      { n: { kk: "Қолданушылар", ru: "Пользователи", en: "Users" }, f: { kk: ["аты", "username", "кіру"], ru: ["имя", "username", "вход"], en: ["name", "username", "login"] }, s: [0, 4] },
      { n: { kk: "Бағалар", ru: "Оценки", en: "Ratings" }, f: { kk: ["қолданушы", "фильм", "балл 1–10"], ru: ["пользователь", "фильм", "балл 1–10"], en: ["user", "movie", "score 1–10"] }, s: [3, 4] },
      { n: { kk: "Пікірлер", ru: "Отзывы", en: "Reviews" }, f: { kk: ["қолданушы", "фильм", "пікір"], ru: ["пользователь", "фильм", "комментарий"], en: ["user", "movie", "comment"] }, s: [3, 4] },
      { n: { kk: "Көру тізімі", ru: "Список «посмотреть»", en: "Watchlist" }, f: { kk: ["қолданушы", "фильм"], ru: ["пользователь", "фильм"], en: ["user", "movie"] }, s: [3, 4] },
      { n: { kk: "Ұсыныстар", ru: "Рекомендации", en: "Recommendations" }, f: { kk: ["кімнен", "кімге (username)", "фильм", "хабарлама"], ru: ["от кого", "кому (username)", "фильм", "сообщение"], en: ["from user", "to username", "movie", "message"] }, s: [4] },
      { n: { kk: "Актерлер", ru: "Актёры", en: "Cast" }, f: { kk: ["актер", "кейіпкер", "фильм"], ru: ["актёр", "персонаж", "фильм"], en: ["actor", "character", "movie"] }, s: [3] }
    ],
    screens: [
      {
        src: "img/movie-home.jpg",
        tab: { kk: "Басты бет", ru: "Главная", en: "Home" },
        desc: {
          kk: "Кинотеатрдың қараңғы көңіл-күйі, бір батыл тақырып және басуға шақыратын бағаланған постерлер қабырғасы.",
          ru: "Тёмное настроение кинозала, один смелый заголовок и стена постеров с оценками, на которые хочется нажать.",
          en: "A dark theater mood, one bold headline and a wall of rated posters that invites a click."
        },
        look: {
          kk: ["Постерлер басты болуы үшін бір қызғылт сары акценті бар қараңғы палитра", "Бір сөзі бөлектелген үлкен тақырып", "Рейтинг белгілері бар постерлер торы", "Түсінікті әрекеттер: тегін бастау, кіру, тіркелу"],
          ru: ["Тёмная палитра с одним оранжевым акцентом, чтобы главными были постеры", "Крупный заголовок с одним выделенным словом", "Сетка постеров с бейджами рейтинга и мягким свечением", "Понятные действия: начать бесплатно, войти, зарегистрироваться"],
          en: ["Dark palette with one orange accent so posters stay the star", "Big headline with a single highlighted word", "Poster grid with rating badges and soft glowing borders", "Clear actions: Start for free, Log in, Sign up"]
        },
        data: {
          kk: ["Жеке аккаунттар үшін тіркелу және кіру", "Дерекқордан алынатын таңдаулы фильмдер мен рейтингтер", "Фильмдер, қолданушылар және орташа баға есептегіштері"],
          ru: ["Регистрация и вход в личный аккаунт", "Избранные фильмы и рейтинги из базы данных", "Счётчики фильмов, пользователей и средней оценки"],
          en: ["Registration and login for personal accounts", "Featured films and ratings pulled from the database", "Counters for movies, users and average rating"]
        }
      },
      {
        src: "img/movie-popular.jpg",
        tab: { kk: "Танымал", ru: "Популярное", en: "Popular" },
        desc: {
          kk: "Ең сүйікті фильмдердің айналмалы қатары: жылы мен ұзақтығы көрініп тұрады, сондықтан тез шешуге болады.",
          ru: "Прокручиваемый ряд самых любимых фильмов: год и длительность видны сразу, чтобы решить быстро.",
          en: "A scrolling row of the most loved films, with year and runtime visible so you can decide fast."
        },
        look: {
          kk: ["Рейтинг белгісі бар көлденең карточкалар", "Күшті ырғақ үшін бас әріптермен тақырып", "Көрнекі тірек ретінде кинозал суреті", "Әр атаудың астында жылы мен ұзақтығы"],
          ru: ["Горизонтальные карточки с бейджем рейтинга", "Заголовок заглавными буквами для сильного ритма", "Фото кинозала как визуальный якорь", "Год и длительность под каждым названием"],
          en: ["Horizontal cards with a rating badge", "Uppercase headline for strong rhythm", "Cinema hall picture as a visual anchor", "Year and runtime under each title"]
        },
        data: {
          kk: ["Бағалар негізінде танымалдық бойынша сұрыптау", "Фильм деректері бэкендтен келеді", "Әр карточка фильм бетіне апарады"],
          ru: ["Сортировка по популярности на основе оценок", "Данные о фильмах приходят с бэкенда", "Каждая карточка ведёт на страницу фильма"],
          en: ["Popularity ordering based on ratings", "Movie data served to the row from the backend", "Each card links to its movie page"]
        }
      },
      {
        src: "img/movie-catalog.jpg",
        tab: { kk: "Каталог", ru: "Каталог", en: "Catalog" },
        desc: {
          kk: "Барлық фильм бір жерде: халықаралық хиттер мен қазақ киносы қатар тұр, тірі есептегіш бар.",
          ru: "Все фильмы в одном месте: мировые хиты рядом с казахстанским кино и живой счётчик.",
          en: "Every film in one place, international hits next to Kazakh cinema, with a live counter."
        },
        look: {
          kk: ["Дөңгелектелген постерлердің біркелкі торы", "Әр карточкада рейтинг, атау және ұзақтық", "Бетті бекітетін градиентті тақырып", "Латын және кирилл атауларына жарайды"],
          ru: ["Ровная сетка карточек со скруглёнными постерами", "Рейтинг, название и длительность на каждой карточке", "Градиентный заголовок, который держит страницу", "Подходит для латинских и кириллических названий"],
          en: ["Even card grid with rounded posters", "Rating, title and runtime on every card", "Gradient headline that anchors the page", "Works for Latin and Cyrillic titles"]
        },
        data: {
          kk: ["Фильмдер санының тірі есептегіші бар толық каталог", "Жоғарғы панельден атау бойынша жылдам іздеу", "Құрылымды жазбалар: атауы, жылы, ұзақтығы, жанрлары, рейтингі"],
          ru: ["Полный каталог с живым счётчиком фильмов", "Быстрый поиск по названию из верхней панели", "Структурированные записи: название, год, длительность, жанры, рейтинг"],
          en: ["Full catalog list with a live movie count", "Fast search by movie title from the top bar", "Structured movie records: title, year, duration, genres, rating"]
        }
      },
      {
        src: "img/movie-movie.jpg",
        tab: { kk: "Фильм беті", ru: "Страница фильма", en: "Movie page" },
        desc: {
          kk: "Бір фильм туралы бәрі: орташа баға, өз бағаң, сипаттама, көру тізімі, пікірлер және актерлер.",
          ru: "Всё об одном фильме: средняя оценка, твоя оценка, описание, список «посмотреть», отзывы и актёры.",
          en: "Everything about one film: average score, your own score, description, watchlist, reviews and cast."
        },
        look: {
          kk: ["Сол жақта мәліметтер, оң жақта сурет", "Орташа және өз бағаң көрсетілген рейтинг блогы", "«Көру» және «Тізімге қосу» батырмалары", "Актер мен кейіпкер жазылған карточкалар"],
          ru: ["Детали слева, картинка справа", "Блок рейтинга со средней и твоей оценкой", "Кнопки «Смотреть» и «В список»", "Карточки актёров с именем персонажа"],
          en: ["Details on the left, artwork on the right", "Rating box with the average and your own score", "Watch and Add to Watchlist buttons", "Cast cards with actor and character"]
        },
        data: {
          kk: ["Бағаны сақтау және орташа мәнді қайта есептеу", "Пікірлерді жариялау және сақтау", "Фильмді жеке көру тізіміне қосу", "Әр фильмге байланған актерлер"],
          ru: ["Сохранение оценки и пересчёт среднего", "Публикация и хранение отзывов", "Добавление фильма в личный список", "Актёры, привязанные к каждому фильму"],
          en: ["Saving a rating and recalculating the average", "Posting and storing reviews", "Adding a film to a personal watchlist", "Cast linked to each movie"]
        }
      },
      {
        src: "img/movie-profile.jpg",
        tab: { kk: "Профиль", ru: "Профиль", en: "Profile" },
        desc: {
          kk: "Жеке кеңістік: атың, үш есептегіш және бағалаған әр фильмің көрсетілген белсенділік лентасы.",
          ru: "Личное пространство: имя, три счётчика и лента активности со всеми фильмами, которые ты оценила.",
          en: "A personal space: your name, three counters and an activity feed with every film you rated and reviewed."
        },
        look: {
          kk: ["Аты және үш есептегіші бар профиль тақырыбы: тізім, пікірлер, бағалар", "Белсенділік, Тізім және Ұсыныстар қойындылары", "Постер, жыл, ұзақтық және сайт рейтингі бар карточкалар", "Әр фильмнің астында өз бағаң мен пікірің"],
          ru: ["Шапка профиля с именем и тремя счётчиками: список, отзывы, оценки", "Вкладки «Активность», «Список» и «Рекомендации» с бейджем", "Карточки с постером, годом, длительностью и рейтингом сайта", "Твоя оценка и отзыв под каждым фильмом"],
          en: ["Profile header with the user's name and three counters: watchlist, reviews, ratings", "Tabs for Activity, Watchlist and Recommendations with a badge", "Activity cards with poster, year, runtime and site rating", "Your own rate and your own review under each film"]
        },
        data: {
          kk: ["Әр қолданушыға арналған тізім, пікір және баға есептегіштері", "Әр фильм үшін сақталатын баға мен пікір", "Қолданушылар арасында username арқылы ұсыныстар", "Әр аккаунттың белсенділік тарихы"],
          ru: ["Счётчики списка, отзывов и оценок для каждого пользователя", "Оценка и отзыв хранятся для каждого фильма", "Рекомендации между пользователями по username", "История активности каждого аккаунта"],
          en: ["Per-user counters for watchlist, reviews and ratings", "Your rating and review stored for every movie", "Recommendations sent between users by username", "Activity history for each account"]
        }
      }
    ]
  },

  {
    id: "bookshop",
    name: "Online Book Shop",
    url: "https://github.com/ka1akat/online-book-shop",
    status: { kk: "Командалық жоба", ru: "Командный проект", en: "Team project" },
    short: { kk: "Кітап сөресі сияқты каталог, іздеу және тапсырыс.", ru: "Каталог-книжная полка, поиск и заказ.", en: "A bookshelf catalogue, search and ordering." },
    intro: {
      kk: "Кітаптарды қарап, себетке салып, тапсырыс беруге болатын интернет-дүкен (ҚБТУ, Online Shop Team). Жаңа нұсқада каталог нағыз кітап сөресі сияқты көрінеді. Менің бөлігім — дерекқор және дизайнның бір бөлігі.",
      ru: "Интернет-магазин, где можно смотреть книги, класть их в корзину и оформлять заказ (КБТУ, команда Online Shop Team). В новой версии каталог выглядит как настоящая книжная полка. Моя часть — база данных и часть дизайна.",
      en: "An online shop where people browse books, fill a cart and place an order (KBTU, Online Shop Team). In the new version the catalogue looks like a real bookshelf. My part is the database and part of the design."
    },
    meta: [
      [{ kk: "Менің үлесім", ru: "Моя часть", en: "My part" }, { kk: "Дерекқор және дизайнның бөлігі", ru: "База данных и часть дизайна", en: "Database and part of the design" }],
      [{ kk: "Ерекшелігі", ru: "Фишка", en: "Standout" }, { kk: "Каталог — кітап сөресі, екі тіл, түнгі режим", ru: "Каталог-полка, два языка, тёмная тема", en: "Bookshelf catalogue, two languages, dark mode" }],
      [{ kk: "Бағалар", ru: "Цены", en: "Prices" }, { kk: "Қазақстан теңгесі", ru: "Казахстанский тенге", en: "Kazakhstani tenge" }]
    ],
    stack: ["Django REST Framework", "Angular", "TypeScript", "SQLite / PostgreSQL"],
    entities: [
      { n: { kk: "Кітаптар", ru: "Книги", en: "Books" }, f: { kk: ["атауы", "авторы", "бағасы", "рейтингі", "санаты", "жылы", "қоймадағы саны"], ru: ["название", "автор", "цена", "рейтинг", "категория", "год", "остаток"], en: ["title", "author", "price", "rating", "category", "year", "stock"] }, s: [1, 2, 4] },
      { n: { kk: "Санаттар", ru: "Категории", en: "Categories" }, f: { kk: ["Әдебиет", "Фэнтези", "Көркем әдебиет", "Балалар кітаптары", "Өзін-өзі дамыту"], ru: ["Литература", "Фэнтези", "Художественная", "Детские книги", "Саморазвитие"], en: ["Literature", "Fantasy", "Fiction", "Children's Books", "Personal Development"] }, s: [0, 1, 2] },
      { n: { kk: "Пікірлер", ru: "Отзывы", en: "Reviews" }, f: { kk: ["қолданушы", "кітап", "баға", "мәтін"], ru: ["пользователь", "книга", "оценка", "текст"], en: ["user", "book", "rating", "text"] }, s: [1] },
      { n: { kk: "Қолданушылар", ru: "Пользователи", en: "Users" }, f: { kk: ["аты-жөні", "email", "құпиясөз", "рөлі: клиент / қызметкер"], ru: ["имя", "email", "пароль", "роль: покупатель / сотрудник"], en: ["full name", "email", "password", "role: customer / staff"] }, s: [3, 4] },
      { n: { kk: "Себет және тапсырыстар", ru: "Корзина и заказы", en: "Cart and orders" }, f: { kk: ["кітаптар", "сома", "төлем мәртебесі", "бронь 15 мин"], ru: ["книги", "сумма", "статус оплаты", "бронь 15 мин"], en: ["books", "total", "payment status", "15-min reservation"] }, s: [2, 4] },
      { n: { kk: "Тілектер тізімі және хабарламалар", ru: "Вишлист и уведомления", en: "Wishlist and notifications" }, f: { kk: ["қолданушы", "кітап", "хабарлама"], ru: ["пользователь", "книга", "уведомление"], en: ["user", "book", "notification"] }, s: [4] }
    ],
    screens: [
      {
        src: "img/bookshop-1.jpg",
        tab: { kk: "Басты бет", ru: "Главная", en: "Home" },
        desc: {
          kk: "Жұмсақ пастель фон, хаттағыдай «Дорогой читатель» деген жазба және ашқың келетін гүлді кітап мұқабасы.",
          ru: "Мягкий пастельный фон, приветствие «Дорогой читатель», как в письме, и обложка с цветами, которую хочется открыть.",
          en: "A soft pastel background, a letter-like “Dear reader” greeting and a flowered cover that invites you to open it."
        },
        look: {
          kk: ["Пастель градиенттер мен жұқа сызықтар", "Қолжазба стиліндегі сөздер: «Дорогой читатель», «правда»", "Бір негізгі батырма: «Открыть книгу»", "Сайт орыс және ағылшын тілдерінде, түнгі режим бар"],
          ru: ["Пастельные градиенты и тонкие линии", "Слова в рукописном стиле: «Дорогой читатель», «правда»", "Одна главная кнопка «Открыть книгу»", "Сайт на русском и английском, есть тёмная тема"],
          en: ["Pastel gradients and thin lines", "Handwritten-style words: “Dear reader”, “actually”", "One main button: “Open the book”", "The site works in Russian and English and has a dark mode"]
        },
        data: {
          kk: ["Санаттар: романдар, ертегілер, фэнтези, өзін-өзі дамыту", "Тіл таңдауы барлық беттерге сақталады"],
          ru: ["Категории: романы, сказки, фэнтези, саморазвитие", "Выбранный язык сохраняется для всех страниц"],
          en: ["Categories: novels, fairy tales, fantasy, self-development", "The chosen language is kept across all pages"]
        }
      },
      {
        src: "img/bookshop-2.jpg",
        tab: { kk: "Үздік кітаптар", ru: "Топ книг", en: "Top rated" },
        desc: {
          kk: "Оқырмандар жоғары бағалаған кітаптар: атаулар жүгіреді, таңдалған кітаптың мұқабасы мен толық сипаттамасы шығады.",
          ru: "Книги с лучшими оценками читателей: названия бегут строкой, у выбранной книги — обложка и полное описание.",
          en: "Books rated highest by readers: titles run in a strip, and the chosen book shows its cover and full description."
        },
        look: {
          kk: ["Орны (#1, #2, #3) көрсетілген үлкен курсив атаулар", "Сол жақта 3D мұқаба және ‹ 3 / 3 › ауыстырғыш", "Рейтинг, санат, жыл және баға кестесі", "«Открыть книгу» батырмасы"],
          ru: ["Крупные курсивные названия с местом (#1, #2, #3)", "3D-обложка слева и переключатель ‹ 3 / 3 ›", "Таблица: рейтинг, категория, год и цена", "Кнопка «Открыть книгу»"],
          en: ["Large italic titles with their place (#1, #2, #3)", "3D cover on the left with a ‹ 3 / 3 › switcher", "Table with rating, category, year and price", "“Open book” button"]
        },
        data: {
          kk: ["Кітаптар оқырман бағасы бойынша іріктеледі", "Сипаттама, автор, жыл мен баға дерекқордан алынады", "Рейтинг пікірлерден есептеледі"],
          ru: ["Книги отбираются по оценкам читателей", "Описание, автор, год и цена берутся из базы данных", "Рейтинг считается по отзывам"],
          en: ["Books are picked by reader ratings", "Description, author, year and price come from the database", "The rating is calculated from reviews"]
        }
      },
      {
        src: "img/bookshop-3.jpg",
        tab: { kk: "Каталог", ru: "Каталог", en: "Catalogue" },
        desc: {
          kk: "Барлық 40 кітап нағыз сөредегідей тұр: түбіршегіне басқанда мұқабасы ашылады, төменде бағасы мен батырмалар.",
          ru: "Все 40 книг стоят как на настоящей полке: нажмёшь на корешок — откроется обложка, внизу цена и кнопки.",
          en: "All 40 books stand like on a real shelf: click a spine to see the cover, with the price and buttons below."
        },
        look: {
          kk: ["Атауы мен авторы жазылған түрлі түсті түбіршектер", "«Сөре» және «Тор» көріністері, сүзгілер", "Атау немесе автор бойынша іздеу жолы", "Төменде: «В корзину» және «Открыть книгу»"],
          ru: ["Цветные корешки с названием и автором", "Режимы «Полка» и «Сетка», фильтры", "Строка поиска по названию или автору", "Внизу: «В корзину» и «Открыть книгу»"],
          en: ["Coloured spines with title and author", "Shelf and Grid views, filters", "Search by title or author", "At the bottom: Add to cart and Open book"]
        },
        data: {
          kk: ["Кітаптар санының есептегіші (40)", "Атау және автор бойынша іздеу сұранысы", "Санат бойынша сүзгілер", "Себетке қосу тапсырысқа жазылады"],
          ru: ["Счётчик количества книг (40)", "Поисковый запрос по названию и автору", "Фильтры по категориям", "Добавление в корзину сохраняется для заказа"],
          en: ["Book counter (40)", "Search query by title and author", "Category filters", "Adding to cart is saved for the order"]
        }
      },
      {
        src: "img/bookshop-4.jpg",
        tab: { kk: "Кіру", ru: "Вход", en: "Log in" },
        desc: {
          kk: "Қарапайым кіру беті: email немесе қызметкер логині, құпиясөз, құпиясөзді қалпына келтіру және тіркелу.",
          ru: "Простая страница входа: email или логин сотрудника, пароль, восстановление пароля и регистрация.",
          en: "A simple login page: email or staff login, password, password recovery and sign-up."
        },
        look: {
          kk: ["Ортада бір карточка, артық ештеңе жоқ", "Құпиясөзді көрсету/жасыру белгішесі", "«Забыли пароль?» және «Регистрация» сілтемелері"],
          ru: ["Одна карточка по центру, ничего лишнего", "Иконка показать/скрыть пароль", "Ссылки «Забыли пароль?» и «Регистрация»"],
          en: ["One centred card, nothing extra", "Show/hide password icon", "“Forgot password?” and “Sign up” links"]
        },
        data: {
          kk: ["Бір форма арқылы клиенттер де, қызметкерлер де кіреді", "Құпиясөз ашық түрде сақталмайды"],
          ru: ["Через одну форму входят и покупатели, и сотрудники", "Пароль не хранится в открытом виде"],
          en: ["Customers and staff log in through the same form", "Passwords are not stored in plain text"]
        }
      },
      {
        src: "img/bookshop-5.jpg",
        tab: { kk: "Профиль", ru: "Профиль", en: "Profile" },
        desc: {
          kk: "Жеке «кітап сөресі»: ex libris карточкасы, мазмұны және тілектер мен сатып алынған кітаптар сөрелері.",
          ru: "Личная «книжная полка»: карточка ex libris, оглавление и полки с вишлистом и купленными книгами.",
          en: "A personal bookshelf: an ex libris card, a table of contents and shelves for the wishlist and bought books."
        },
        look: {
          kk: ["Кітаптағыдай «Chapter I · Profile» тақырыбы", "Мазмұны: Профиль, Себет, Тапсырыстар, Тілектер, Хабарламалар", "Сатып алынған кітаптар сөреде түбіршек болып тұрады"],
          ru: ["Заголовок «Chapter I · Profile», как в книге", "Оглавление: профиль, корзина, заказы, вишлист, уведомления", "Купленные книги стоят на полке корешками"],
          en: ["A “Chapter I · Profile” header, like in a book", "Contents: profile, cart, orders, wishlist, notifications", "Bought books stand on a shelf as spines"]
        },
        data: {
          kk: ["Себет, тапсырыс, сұраныс, тілек және хабарлама есептегіштері", "Тапсырыс тарихы және сатып алынған кітаптар", "Әр қолданушының тілектер тізімі"],
          ru: ["Счётчики корзины, заказов, запросов, вишлиста и уведомлений", "История заказов и купленные книги", "Вишлист каждого пользователя"],
          en: ["Counters for cart, orders, requests, wishlist and notifications", "Order history and bought books", "A wishlist for each user"]
        }
      }
    ]
  },

  {
    id: "university",
    name: "University System",
    url: "https://github.com/Nurches/java_project",
    status: { kk: "Командалық жоба · Java", ru: "Командный проект · Java", en: "Team project · Java" },
    short: { kk: "Рөлдері бар университетті басқару жүйесі.", ru: "Система управления университетом с ролями.", en: "A role-based university management system." },
    intro: {
      kk: "ООП курсына арналған консольдік қосымша: әкімші, менеджер, оқытушы және студент әрқайсысы өз мәзірімен жұмыс істейді. Деректер файлға сақталады.",
      ru: "Консольное приложение для курса ООП: администратор, менеджер, преподаватель и студент работают каждый в своём меню. Данные сохраняются в файл.",
      en: "A console app for the OOP course: admin, manager, teacher and student each work in their own menu. Data is saved to a file."
    },
    meta: [
      [{ kk: "Курс", ru: "Курс", en: "Course" }, { kk: "ООП және жобалау", ru: "ООП и дизайн", en: "OOP and Design" }],
      [{ kk: "Сақтау", ru: "Хранение", en: "Storage" }, { kk: "Сериализация (.ser), SQL миграциялары", ru: "Сериализация (.ser), SQL-миграции", en: "Serialization (.ser), SQL migrations" }]
    ],
    stack: ["Java", "OOP", "PostgreSQL (SQL)"],
    entities: [
      { n: { kk: "Қолданушылар", ru: "Пользователи", en: "Users" }, f: { kk: ["Admin", "Manager", "Teacher", "Student"], ru: ["Admin", "Manager", "Teacher", "Student"], en: ["Admin", "Manager", "Teacher", "Student"] }, s: [] },
      { n: { kk: "Курстар", ru: "Курсы", en: "Courses" }, f: { kk: ["тіркелу", "мәртебе: PENDING / APPROVED / REJECTED"], ru: ["регистрация", "статус: PENDING / APPROVED / REJECTED"], en: ["registration", "status: PENDING / APPROVED / REJECTED"] }, s: [] },
      { n: { kk: "Бағалар", ru: "Оценки", en: "Marks" }, f: { kk: ["баға", "GPA", "транскрипт"], ru: ["оценка", "GPA", "транскрипт"], en: ["mark", "GPA", "transcript"] }, s: [] },
      { n: { kk: "Ғылым", ru: "Наука", en: "Research" }, f: { kk: ["мақалалар", "h-index", "журналдар"], ru: ["статьи", "h-index", "журналы"], en: ["papers", "h-index", "journals"] }, s: [] }
    ],
    features: {
      kk: ["Курсқа тіркелу және оны бекіту", "Бағалар, GPA, транскрипт, оқытушы рейтингі", "Жаңалықтар, пікірлер, қызметкер хабарламалары", "PBKDF2 құпиясөз хэштеу және аудит журналы"],
      ru: ["Регистрация на курсы и её подтверждение", "Оценки, GPA, транскрипт, рейтинг преподавателей", "Новости, комментарии, сообщения сотрудников", "Хеширование паролей PBKDF2 и журнал аудита"],
      en: ["Course registration with approval", "Marks, GPA, transcripts, teacher ratings", "News, comments, staff messages", "PBKDF2 password hashing and an audit log"]
    },
    screens: []
  }
];
