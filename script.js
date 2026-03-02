/* ========================================
   ИСТОРИЯ БЕЛАРУСИ - ПОЛНАЯ ВЕРСИЯ
   Все даты из сборников 10 и 11 классов
   ======================================== */

// ЛИЧНОСТИ (20)
const leadersData = [
    { name: "Всеслав Чародей", dates: "1029-1101", title: "Князь Полоцкий", icon: "👑", desc: "Строитель Софийского собора в Полоцке", achievements: ["🏰 Строительство", "📜 Культура"] },
    { name: "Евфросиния Полоцкая", dates: "1101-1173", title: "Просветительница", icon: "✝️", desc: "Первая женщина-просветительница", achievements: ["📚 Просвещение", "⛪ Строительство"] },
    { name: "Витовт Великий", dates: "1350-1430", title: "ВКЛ Князь", icon: "🦅", desc: "Победа в Грюнвальдской битве 1410", achievements: ["⚔️ Грюнвальд", "🗺️ Расширение"] },
    { name: "Франциск Скорина", dates: "1485-1551", title: "Первопечатник", icon: "📖", desc: "Первый восточнославянский книгопечатник", achievements: ["📰 Книгопечатание", "🌍 Гуманизм"] },
    { name: "Кастусь Калиновский", dates: "1838-1864", title: "Революционер", icon: "⚔️", desc: "Руководитель восстания 1863-1864", achievements: ["📰 «Мужыцкая праўда»", "✊ Свобода"] },
    { name: "Янка Купала", dates: "1882-1942", title: "Поэт", icon: "✍️", desc: "Классик белорусской литературы", achievements: ["📝 Литература", "🇧🇾 Сознание"] },
    { name: "Миндовг", dates: "~1200-1263", title: "Первый король", icon: "🏰", desc: "Основатель ВКЛ, коронован в 1253", achievements: ["👑 Коронация", "🏛️ ВКЛ"] },
    { name: "Лев Сапега", dates: "1557-1633", title: "Канцлер ВКЛ", icon: "📜", desc: "Автор III Статута ВКЛ 1588", achievements: ["📖 Статут", "🏛️ Управление"] },
    { name: "Якуб Колас", dates: "1882-1956", title: "Писатель", icon: "🎨", desc: "Классик белорусской литературы", achievements: ["📚 «Новая земля»", "✍️ Проза"] },
    { name: "Максим Богданович", dates: "1891-1917", title: "Поэт", icon: "🎭", desc: "Автор сборника «Вянок»", achievements: ["📖 «Вянок»", "🌟 Символизм"] },
    { name: "Михаил Огинский", dates: "1765-1833", title: "Композитор", icon: "🎹", desc: "Автор полонеза «Прощание с Родиной»", achievements: ["🎵 Полонез", "🏛️ Политика"] },
    { name: "Тадеуш Костюшко", dates: "1746-1817", title: "Военачальник", icon: "⚔️", desc: "Руководитель восстания 1794", achievements: ["🇺🇸 Война США", "✊ Восстание"] },
    { name: "Марк Шагал", dates: "1887-1985", title: "Художник", icon: "🎨", desc: "Авангардист из Витебска", achievements: ["🖼️ Авангард", "🌙 «Над городом»"] },
    { name: "Жорес Алфёров", dates: "1930-2019", title: "Физик", icon: "🔬", desc: "Нобелевская премия 2000", achievements: ["🏆 Нобель", "🔬 Полупроводники"] },
    { name: "Светлана Алексиевич", dates: "1948-", title: "Писатель", icon: "📚", desc: "Нобелевская премия 2015", achievements: ["🏆 Нобель", "📖 Проза"] },
    { name: "Владимир Мулявин", dates: "1941-2003", title: "Музыкант", icon: "🎸", desc: "Основатель «Песняров»", achievements: ["🎸 «Песняры»", "🎵 Фольк-рок"] },
    { name: "Василь Быков", dates: "1924-2003", title: "Писатель", icon: "📖", desc: "Мастер военной прозы", achievements: ["📖 «Сотников»", "⚔️ Война"] },
    { name: "Гедимин", dates: "1275-1341", title: "ВКЛ Князь", icon: "🏛️", desc: "Основатель династии Гедиминовичей", achievements: ["🏰 Вильно", "🗺️ Расширение"] },
    { name: "Кирилл Туровский", dates: "1130-1182", title: "Богослов", icon: "📚", desc: "Писатель и епископ Туровский", achievements: ["📖 «Слова»", "⛪ Богословие"] },
    { name: "Иван Лучанок", dates: "1933-2015", title: "Композитор", icon: "🎵", desc: "Народный артист Беларуси", achievements: ["🎵 «Алеся»", "🎤 Песни"] }
];

// ХРОНОЛОГИЯ (100+ событий)
const eventsData = [
    { year: "~3,5 млн лет назад", title: "Появление австралопитека", desc: "Начало человеческой эволюции", period: "ancient", context: "Формирование индоевропейской общности" },
    { year: "100-35 тыс. лет назад", title: "Палеолит на территории Беларуси", desc: "Проникновение неандертальцев", period: "ancient", context: "Расселение кроманьонцев из Африки" },
    { year: "24 тыс. до н.э.", title: "Стоянка Юровичи", desc: "Древняя стоянка первобытных людей", period: "ancient", context: "Расселение кроманьонцев в Европе" },
    { year: "22-21 тыс. до н.э.", title: "Стоянка Бердыж", desc: "Древняя стоянка в Чечерском районе", period: "ancient", context: "Люди современного типа в США и Чили" },
    { year: "12 тыс. до н.э.", title: "Отступление ледника", desc: "Окончательное отступление ледника", period: "ancient", context: "Заселение человеком всех континентов" },
    { year: "9-5 тыс. до н.э.", title: "Мезолит", desc: "Средний каменный век. Лук и стрелы", period: "ancient", context: "Неолитическая революция" },
    { year: "Конец 5-го - конец 3-го тыс. до н.э.", title: "Неолит", desc: "Новый каменный век. Производящее хозяйство", period: "ancient", context: "Цивилизации в Египте и Месопотамии" },
    { year: "Середина 3 тыс. до н.э.", title: "Индоевропейцы", desc: "Проникновение индоевропейцев", period: "ancient", context: "Древнеиндийская цивилизация" },
    { year: "V в. до н.э.", title: "Геродот о белорусах", desc: "Первое упоминание в «Истории»", period: "ancient", context: "Строительство Афинского Акрополя" },
    { year: "I в.", title: "Венеды", desc: "Упоминание славян Плинием Старшим", period: "ancient", context: "Возникновение христианства" },
    { year: "476 г.", title: "Падение Рима", desc: "Конец Западной Римской империи", period: "medieval", context: "Проживание славян на юге" },
    { year: "862 г.", title: "Первое упоминание Полоцка", desc: "Начало древнебелорусской государственности", period: "medieval", context: "Призвание Рюрика в Новгород" },
    { year: "980 г.", title: "Первое упоминание Турова", desc: "Поход Владимира на Полоцк", period: "medieval", context: "Владимир Святославич в Киеве" },
    { year: "992 г.", title: "Полоцкая епархия", desc: "Создание Полоцкой епархии", period: "medieval", context: "Крещение Руси 988 г." },
    { year: "1005 г.", title: "Туровская епархия", desc: "Создание Туровской епархии. Епископ Фома", period: "medieval", context: "Основание Болонского университета" },
    { year: "1021 г.", title: "Поход на Новгород", desc: "Полоцкий князь Брячислав совершил поход", period: "medieval", context: "Поход Ярослава на Берестье" },
    { year: "1044-1101 гг.", title: "Всеслав Чародей", desc: "Правление в Полоцке. Наивысшее могущество", period: "medieval", context: "Раскол христианства 1054 г." },
    { year: "3 марта 1067 г.", title: "Битва на Немиге", desc: "Битва с сыновьями Ярослава Мудрого", period: "medieval", context: "Нормандское завоевание Англии 1066" },
    { year: "1101 г.", title: "Евфросиния Полоцкая", desc: "Рождение первой женщины-просветительницы", period: "medieval", context: "I Крестовый поход" },
    { year: "1120-е гг.", title: "Спасо-Преображенский монастырь", desc: "Основание в Полоцке", period: "medieval", context: "Повесть временных лет" },
    { year: "1127 г.", title: "Гродно", desc: "Первое упоминание Городни", period: "medieval", context: "Правление Мстислава Великого" },
    { year: "1129 г.", title: "Захват Полоцка", desc: "Киевским князем Мстиславом", period: "medieval", context: "Высылка полоцких князей в Византию" },
    { year: "1142 г.", title: "Гомель", desc: "Первое упоминание Гомеля", period: "medieval", context: "Возвращение полоцких князей" },
    { year: "1155 г.", title: "Мозырь", desc: "Первое упоминание Мозыря", period: "medieval", context: "Раздробленность Туровского княжества" },
    { year: "1161 г.", title: "Крест Евфросинии", desc: "Создан мастером Лазарем Богша", period: "medieval", context: "Набеги половцев" },
    { year: "1201 г.", title: "Рига", desc: "Образование г. Риги в устье Двины", period: "medieval", context: "Четвертый крестовый поход" },
    { year: "~1240 г.", title: "Образование ВКЛ", desc: "Формирование Великого Княжества Литовского", period: "medieval", context: "Монгольское нашествие на Русь" },
    { year: "1253 г.", title: "Коронация Миндовга", desc: "Образование ВКЛ с согласия Папы Римского", period: "medieval", context: "Захват Багдада монголами" },
    { year: "1295-1316 гг.", title: "Витень", desc: "Правление Великого князя Литовского", period: "medieval", context: "Появление парламента в Англии" },
    { year: "1316-1341 гг.", title: "Гедимин", desc: "Правление. Возведение Лидского замка", period: "medieval", context: "Литовская Православная митрополия" },
    { year: "1345-1377 гг.", title: "Ольгерд", desc: "Правление. Битва на Синих Водах 1362", period: "medieval", context: "Изгнание монголов из Китая" },
    { year: "1377-1392 гг.", title: "Ягайло", desc: "Правление. Кревская уния 1385", period: "medieval", context: "Великий раскол в Католической церкви" },
    { year: "1385 г.", title: "Кревская уния", desc: "Династическая уния ВКЛ и Польши", period: "medieval", context: "Столетняя война" },
    { year: "1390 г.", title: "Берестье", desc: "Первый белорусский город с Магдебургским правом", period: "medieval", context: "Гражданская война в ВКЛ" },
    { year: "1392 г.", title: "Островское соглашение", desc: "Власть Витовта в ВКЛ", period: "medieval", context: "Ликвидация удельных княжеств" },
    { year: "15 июля 1410 г.", title: "Грюнвальдская битва", desc: "Победа над Тевтонским орденом", period: "medieval", context: "Великая война 1409-1411" },
    { year: "1413 г.", title: "Городельская уния", desc: "Расширение прав католической шляхты", period: "medieval", context: "Гуситское движение в Чехии" },
    { year: "1432 г.", title: "Привилей Сигизмунда", desc: "Подтверждение прав шляхты", period: "medieval", context: "Династическая война" },
    { year: "1440-1492 гг.", title: "Казимир", desc: "Правление. Судебник Казимира 1468", period: "medieval", context: "Падение Константинополя 1453" },
    { year: "1492 г.", title: "Привилей Александра", desc: "Усиление прав знати", period: "medieval", context: "Открытие Америки Колумбом" },
    { year: "1495 г.", title: "Цехи в Вильно", desc: "Создание цеха золотников и портных", period: "renaissance", context: "Появление рейхстага" },
    { year: "1499 г.", title: "Менск", desc: "Получил Магдебургское право", period: "renaissance", context: "Морской путь в Индию" },
    { year: "1514 г.", title: "Битва под Оршей", desc: "Победа ВКЛ над московским войском", period: "renaissance", context: "Реформация в Европе" },
    { year: "1517 г.", title: "Франциск Скорина", desc: "Напечатал «Псалтирь» в Праге", period: "renaissance", context: "95 тезисов Мартина Лютера" },
    { year: "1522 г.", title: "Малая подорожная книжица", desc: "Издание Скориной", period: "renaissance", context: "Начало Реформации" },
    { year: "1529 г.", title: "I Статут ВКЛ", desc: "Первый полный кодекс законов", period: "renaissance", context: "Лютеранская церковь в Слуцке" },
    { year: "1557 г.", title: "Устава на волоки", desc: "Аграрная реформа. Волочная помера", period: "renaissance", context: "Начало Ливонской войны" },
    { year: "1562 г.", title: "Катехизис Будного", desc: "Издание на старобелорусском языке", period: "renaissance", context: "Раскол кальвинистской церкви" },
    { year: "1563 г.", title: "Полоцк взят", desc: "Российским войском", period: "renaissance", context: "Битва на реке Улле" },
    { year: "1566 г.", title: "II Статут ВКЛ", desc: "Закрепление власти шляхты", period: "renaissance", context: "Тридентский собор" },
    { year: "1 июля 1569 г.", title: "Люблинская уния", desc: "Образование Речи Посполитой", period: "renaissance", context: "Расцвет Ренессанса в Европе" },
    { year: "1579 г.", title: "Виленская академия", desc: "Преобразование коллегиума", period: "renaissance", context: "Стефан Баторий овладел Полоцком" },
    { year: "1581 г.", title: "Главный Трибунал ВКЛ", desc: "Высший судебный орган", period: "renaissance", context: "Республика Соединенных провинций" },
    { year: "1588 г.", title: "III Статут ВКЛ", desc: "Главный правовой кодекс", period: "renaissance", context: "Нантский эдикт" },
    { year: "1596 г.", title: "Брестская уния", desc: "Церковная уния православных с католиками", period: "renaissance", context: "Грегорианский календарь" },
    { year: "1609 г.", title: "Война с Россией", desc: "Начало войны. Москва занята 1610", period: "modern", context: "Тридцатилетняя война" },
    { year: "1618 г.", title: "Орден Базилиан", desc: "Основание. Возобновление боевых действий", period: "modern", context: "Деулинское перемирие" },
    { year: "1623 г.", title: "Витебское восстание", desc: "Антиуниатское восстание", period: "modern", context: "Альтмаркское перемирие" },
    { year: "1631 г.", title: "Букварь Соболя", desc: "Публикация Спиридоном Соболем", period: "modern", context: "Вступление Франции в Тридцатилетнюю войну" },
    { year: "1648-1651 гг.", title: "Восстание Хмельницкого", desc: "Казацко-крестьянская война", period: "modern", context: "Вестфальский мир" },
    { year: "1654-1667 гг.", title: "Война с Россией", desc: "Война против Речи Посполитой", period: "modern", context: "Английская революция" },
    { year: "1667 г.", title: "Андрусовское перемирие", desc: "Россия получила Левобережную Украину", period: "modern", context: "Дискриминация православной церкви" },
    { year: "1697 г.", title: "Польский язык", desc: "Замена старобелорусского в делопроизводстве", period: "modern", context: "Правление Петра I" },
    { year: "1700-1721 гг.", title: "Северная война", desc: "Война России против Швеции", period: "modern", context: "Ништадтский мир" },
    { year: "1772 г.", title: "Первый раздел", desc: "Раздел Речи Посполитой", period: "modern", context: "Война за независимость США" },
    { year: "1793 г.", title: "Второй раздел", desc: "Центральная Беларусь к России", period: "modern", context: "Великая французская революция" },
    { year: "1794 г.", title: "Восстание Костюшко", desc: "Восстание в Кракове", period: "modern", context: "Французская революция" },
    { year: "1795 г.", title: "Третий раздел", desc: "Ликвидация Речи Посполитой", period: "modern", context: "Наполеоновские войны" },
    { year: "1812 г.", title: "Отечественная война", desc: "Война Наполеона против России", period: "modern", context: "Наполеоновские войны" },
    { year: "1830-1831 гг.", title: "Восстание 1830-1831", desc: "Польско-литовско-белорусское восстание", period: "modern", context: "Июльская революция во Франции" },
    { year: "1839 г.", title: "Полоцкий собор", desc: "Упразднение Брестской унии", period: "modern", context: "Закрытие Демократического товарищества" },
    { year: "1863-1864 гг.", title: "Восстание Калиновского", desc: "Национально-освободительное восстание", period: "modern", context: "Гражданская война в США" },
    { year: "1864 г.", title: "Учительская семинария", desc: "Первая в Российской империи в Молодечно", period: "modern", context: "Земская и судебная реформы" },
    { year: "1884 г.", title: "Группа «Гомон»", desc: "Идея о существовании белорусской нации", period: "modern", context: "Убийство Александра II" },
    { year: "1897 г.", title: "Бунд", desc: "Всеобщий еврейский рабочий союз", period: "modern", context: "Перепись населения Российской империи" },
    { year: "1903 г.", title: "БСГ", desc: "Белорусская социалистическая громада", period: "modern", context: "II съезд РСДРП в Минске" },
    { year: "1905-1907 гг.", title: "Первая революция", desc: "Манифест 17 октября", period: "modern", context: "Русско-японская война" },
    { year: "1906 г.", title: "Наша Нива", desc: "Издание легальной газеты", period: "modern", context: "Столыпинская реформа" },
    { year: "1914-1918 гг.", title: "Первая мировая война", desc: "Оборона Сморгони", period: "modern", context: "Убийство Ф. Фердинанда" },
    { year: "1917 г.", title: "Революции", desc: "Февральская и Октябрьская революции", period: "contemporary", context: "США вступили в ПМВ" },
    { year: "1918 г.", title: "БНР", desc: "25 марта — провозглашение Белорусской Народной Республики", period: "contemporary", context: "Брестский мир. Окончание ПМВ" },
    { year: "1919 г.", title: "БССР", desc: "1 января — провозглашение БССР", period: "contemporary", context: "Версальская конференция" },
    { year: "1920 г.", title: "Советско-польская война", desc: "31 июля — Декларация ССРБ", period: "contemporary", context: "Создание НСДАП" },
    { year: "1921 г.", title: "Рижский мир", desc: "Завершение советско-польской войны", period: "contemporary", context: "Переход к НЭПу" },
    { year: "1922 г.", title: "Образование СССР", desc: "30 декабря — I Всесоюзный съезд Советов", period: "contemporary", context: "Поход на Рим. Фашисты в Италии" },
    { year: "1924 г.", title: "Первое укрупнение БССР", desc: "Присоединение Витебской, Гомельской губерний", period: "contemporary", context: "II Всесоюзный съезд. Конституция СССР" },
    { year: "1926 г.", title: "Второе укрупнение БССР", desc: "Присоединение Гомельского и Речицкого уездов", period: "contemporary", context: "Режим Пилсудского в Польше" },
    { year: "1939 г.", title: "Воссоединение", desc: "17 сентября — Освободительный поход в Западную Беларусь", period: "contemporary", context: "Начало Второй мировой войны" },
    { year: "1941-1944 гг.", title: "Великая Отечественная", desc: "Оборона Брестской крепости. Сожжение Хатыни", period: "contemporary", context: "Нападение Германии на СССР" },
    { year: "1944 г.", title: "Операция «Багратион»", desc: "23 июня — начало. 3 июля — освобождение Минска", period: "contemporary", context: "Открытие Второго фронта" },
    { year: "1945 г.", title: "БССР в ООН", desc: "26 июня — подписание Устава ООН", period: "contemporary", context: "Окончание Второй мировой" },
    { year: "1986 г.", title: "Чернобыль", desc: "26 апреля — авария на ЧАЭС", period: "contemporary", context: "Перестройка в СССР" },
    { year: "1990 г.", title: "Декларация о суверенитете", desc: "27 июля — Верховный Совет БССР принял Декларацию", period: "contemporary", context: "Объединение Германии" },
    { year: "1991 г.", title: "Независимость", desc: "25 августа — суверенитет. 19 сентября — Республика Беларусь", period: "contemporary", context: "Беловежские соглашения. Распад СССР" },
    { year: "1994 г.", title: "Конституция", desc: "15 марта — Принятие. 10 июля — Выборы Президента", period: "contemporary", context: "Первая чеченская война" },
    { year: "1996 г.", title: "Референдум", desc: "24 ноября — Реформирование системы власти", period: "contemporary", context: "Россия вступила в Совет Европы" },
    { year: "1999 г.", title: "Союзное государство", desc: "8 декабря — Договор о создании", period: "contemporary", context: "Агрессия НАТО в Югославии" },
    { year: "2022 г.", title: "Конституционный референдум", desc: "27 февраля — Четвертый республиканский референдум", period: "contemporary", context: "СВО на Украине" },
    { year: "2024 г.", title: "ШОС и БРИКС", desc: "Беларусь — полноправный член ШОС. Партнер БРИКС", period: "contemporary", context: "Расширение БРИКС" }
];

// КАРТОЧКИ
const flashcardsData = [
    { q: "Когда первое упоминание Полоцка?", a: "862 год" },
    { q: "Кто основал ВКЛ?", a: "Миндовг (коронация 1253 г.)" },
    { q: "Когда Грюнвальдская битва?", a: "15 июля 1410 года" },
    { q: "Кто такой Скорина?", a: "Первый восточнославянский книгопечатник" },
    { q: "Когда Люблинская уния?", a: "1569 год" },
    { q: "Кто написал «Мужыцкую праўду»?", a: "Кастусь Калиновский" },
    { q: "Когда БНР?", a: "25 марта 1918 года" },
    { q: "Когда независимость РБ?", a: "1991 год" },
    { q: "Кто такая Евфросиния Полоцкая?", a: "Первая женщина-просветительница XII века" },
    { q: "Когда III Статут ВКЛ?", a: "1588 год" }
];

// ТЕСТЫ (30 вопросов)
const quizData = [
    { q: "Когда первое упоминание Полоцка?", a: ["862 г.", "980 г.", "1044 г.", "1101 г."], c: 0 },
    { q: "Кто такая Евфросиния Полоцкая?", a: ["Княгиня", "Просветительница", "Жена Всеслава", "Основательница БНР"], c: 1 },
    { q: "Когда Грюнвальдская битва?", a: ["1385 г.", "1410 г.", "1514 г.", "1569 г."], c: 1 },
    { q: "Кто написал «Мужыцкую праўду»?", a: ["Купала", "Скорина", "Калиновский", "Богданович"], c: 2 },
    { q: "Когда Брестская уния?", a: ["1566 г.", "1569 г.", "1596 г.", "1654 г."], c: 2 },
    { q: "Когда Скорина напечатал «Псалтирь»?", a: ["1514 г.", "1517 г.", "1522 г.", "1529 г."], c: 1 },
    { q: "Когда Люблинская уния?", a: ["1514 г.", "1566 г.", "1569 г.", "1596 г."], c: 2 },
    { q: "Кто такой Всеслав Чародей?", a: ["ВКЛ князь", "Полоцкий князь", "Король Польши", "Основатель БНР"], c: 1 },
    { q: "Когда I Статут ВКЛ?", a: ["1514 г.", "1529 г.", "1566 г.", "1588 г."], c: 1 },
    { q: "Кто такой Миндовг?", a: ["Первый король Литвы", "Полоцкий князь", "Московский царь", "Польский король"], c: 0 },
    { q: "Битва под Оршей?", a: ["1410 г.", "1514 г.", "1654 г.", "1700 г."], c: 1 },
    { q: "Когда БНР?", a: ["1917 г.", "1918 г.", "1919 г.", "1920 г."], c: 1 },
    { q: "Когда началась ВОВ?", a: ["1939 г.", "1940 г.", "1941 г.", "1942 г."], c: 2 },
    { q: "Когда Чернобыль?", a: ["1984 г.", "1985 г.", "1986 г.", "1987 г."], c: 2 },
    { q: "Когда независимость Беларуси?", a: ["1990 г.", "1991 г.", "1992 г.", "1993 г."], c: 1 },
    { q: "Кто руководил восстанием 1863-1864?", a: ["Костюшко", "Ясинский", "Калиновский", "Траугутт"], c: 2 },
    { q: "Когда Конституция РБ?", a: ["1991 г.", "1994 г.", "1996 г.", "2004 г."], c: 1 },
    { q: "Когда первый раздел Речи Посполитой?", a: ["1772 г.", "1793 г.", "1795 г.", "1812 г."], c: 0 },
    { q: "Кто такой Витовт Великий?", a: ["Король Польши", "ВКЛ князь", "Полоцкий князь", "Московский царь"], c: 1 },
    { q: "Когда БССР в ООН?", a: ["1939 г.", "1944 г.", "1945 г.", "1956 г."], c: 2 },
    { q: "Кревская уния?", a: ["1385 г.", "1410 г.", "1569 г.", "1596 г."], c: 0 },
    { q: "Восстание Костюшко?", a: ["1791 г.", "1794 г.", "1795 г.", "1812 г."], c: 1 },
    { q: "Когда образовано ВКЛ?", a: ["1240 г.", "1253 г.", "1385 г.", "1410 г."], c: 1 },
    { q: "«Наша Ніва»?", a: ["Газета", "Журнал", "Книга", "Партия"], c: 0 },
    { q: "Когда воссоединение Западной Беларуси?", a: ["1939 г.", "1940 г.", "1944 г.", "1945 г."], c: 0 },
    { q: "Когда создана БСГ?", a: ["1900 г.", "1903 г.", "1905 г.", "1917 г."], c: 1 },
    { q: "Когда освобождён Минск?", a: ["23 июня", "3 июля", "9 мая", "26 июня"], c: 1 },
    { q: "Когда Беларусь в ШОС?", a: ["2020 г.", "2022 г.", "2024 г.", "2025 г."], c: 2 },
    { q: "III Статут ВКЛ?", a: ["Военный кодекс", "Правовой кодекс", "Религиозный документ", "Торговый"], c: 1 },
    { q: "Референдум 1996?", a: ["1994 г.", "1996 г.", "2004 г.", "2022 г."], c: 1 }
];

// ФАКТЫ
const facts = [
    "💡 Франциск Скорина издал первую печатную книгу на старобелорусском языке в 1517 году.",
    "💡 Витовт Великий правил ВКЛ 38 лет — период наивысшего расцвета.",
    "💡 Евфросиния Полоцкая — первая женщина-просветительница в XII веке.",
    "💡 Грюнвальдская битва 1410 — одна из крупнейших битв средневековья.",
    "💡 III Статут ВКЛ 1588 — один из прогрессивнейших законов Европы.",
    "💡 БССР — одна из стран-учредительниц ООН в 1945 году.",
    "💡 Полоцк впервые упомянут в 862 году — древнейший город Беларуси.",
    "💡 Кастусь Калиновский издавал газету «Мужыцкая праўда».",
    "💡 Марк Шагал родился в Витебске и стал всемирно известным.",
    "💡 Светлана Алексиевич получила Нобелевскую премию в 2015."
];

// Состояние
let state = {
    currentQuestion: 0,
    score: 0,
    answered: false,
    quizTimer: null,
    startTime: 0,
    currentFlashcard: 0,
    flashcardsKnown: 0,
    xp: parseInt(localStorage.getItem('xp') || '0'),
    streak: parseInt(localStorage.getItem('streak') || '0'),
    lastVisit: localStorage.getItem('lastVisit') || '',
    viewedLeaders: JSON.parse(localStorage.getItem('viewedLeaders') || '[]'),
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
    bestScore: parseInt(localStorage.getItem('bestScore') || '0')
};

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    checkStreak();
    initAll();
});

function initAll() {
    initNavigation();
    initSearch();
    initScrollEffects();
    initStats();
    initLeaders();
    initTimeline();
    updateBestScore();
    updateStreak();
    setTimeout(() => showNotification('Добро пожаловать! 🎓', 'success'), 1000);
}

function initNavigation() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.querySelector('.nav-menu');
    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileBtn.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
        });
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileBtn.textContent = '☰';
            });
        });
    }
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
        updateScrollToTop();
    });
}

function initSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchOverlay) searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        setTimeout(() => searchInput?.focus(), 300);
    });
    if (searchClose && searchOverlay) searchClose.addEventListener('click', () => searchOverlay.classList.remove('active'));
    if (searchOverlay) searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) searchOverlay.classList.remove('active');
    });
    if (searchInput) searchInput.addEventListener('input', (e) => performSearch(e.target.value));
    
    document.querySelectorAll('.hint-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            const term = tag.dataset.search;
            if (searchInput) searchInput.value = term;
            performSearch(term);
        });
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            if (searchOverlay) searchOverlay.classList.add('active');
            if (searchInput) setTimeout(() => searchInput.focus(), 300);
        }
        if (e.key === 'Escape' && searchOverlay) searchOverlay.classList.remove('active');
    });
}

function performSearch(query) {
    const results = document.getElementById('searchResults');
    if (!results) return;
    query = query.toLowerCase().trim();
    if (query.length < 2) { results.innerHTML = ''; return; }
    
    const leadersFound = leadersData.filter(l => l.name.toLowerCase().includes(query) || l.title.toLowerCase().includes(query));
    const eventsFound = eventsData.filter(e => e.title.toLowerCase().includes(query) || e.year.toLowerCase().includes(query));
    
    let html = '';
    if (leadersFound.length > 0) {
        html += '<h4 style="color: var(--gold); margin: 1rem 0 0.5rem;">👤 Личности</h4>';
        html += leadersFound.slice(0, 5).map(l => `<div style="padding: 0.75rem; border-bottom: 1px solid rgba(212,175,55,0.1); cursor: pointer;" onclick="document.getElementById('searchOverlay').classList.remove('active'); document.getElementById('leaders').scrollIntoView({behavior: 'smooth'});"><div style="color: var(--gold);">${l.icon} ${l.name}</div><div style="color: var(--text-muted); font-size: 0.85rem;">${l.dates}</div></div>`).join('');
    }
    if (eventsFound.length > 0) {
        html += '<h4 style="color: var(--gold); margin: 1rem 0 0.5rem;">📜 События</h4>';
        html += eventsFound.slice(0, 10).map(e => `<div style="padding: 0.75rem; border-bottom: 1px solid rgba(212,175,55,0.1);"><div style="color: var(--gold);">${e.year} - ${e.title}</div></div>`).join('');
    }
    if (leadersFound.length === 0 && eventsFound.length === 0) html = '<p style="padding: 2rem; text-align: center; color: var(--text-muted);">Ничего не найдено</p>';
    results.innerHTML = html;
}

function initScrollEffects() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1, rootMargin: '50px' });
    document.querySelectorAll('.timeline-item, .leader-card, .stat-card').forEach(el => observer.observe(el));
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            document.querySelectorAll('.timeline-item').forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.classList.remove('hidden');
                    setTimeout(() => item.classList.add('visible'), 50);
                } else {
                    item.classList.add('hidden');
                    item.classList.remove('visible');
                }
            });
        });
    });
}

function initStats() {
    const stats = [{ id: 'statLeaders', value: 67 }, { id: 'statEvents', value: eventsData.length }, { id: 'statQuestions', value: 30 }, { id: 'statStreak', value: state.streak }];
    stats.forEach(stat => {
        const el = document.getElementById(stat.id);
        if (el) {
            let current = 0;
            const increment = stat.value / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= stat.value) { el.textContent = stat.value; clearInterval(timer); }
                else el.textContent = Math.floor(current);
            }, 30);
        }
    });
    updateStatsDisplay();
    updateProgress();
}

function updateStatsDisplay() {
    const el = document.getElementById('favoritesCountDisplay');
    if (el) el.textContent = state.favorites.length;
    const xp = document.getElementById('xpPoints');
    if (xp) xp.textContent = state.xp;
    const streak = document.getElementById('currentStreak');
    if (streak) streak.textContent = state.streak;
}

function updateProgress() {
    const percent = Math.round((state.viewedLeaders.length / leadersData.length) * 100);
    const el = document.getElementById('progressPercent');
    const fill = document.getElementById('progressFillLarge');
    if (el) el.textContent = `${percent}%`;
    if (fill) fill.style.width = `${percent}%`;
}

function initLeaders() {
    const grid = document.getElementById('leadersGrid');
    if (!grid) return;
    grid.innerHTML = leadersData.map(l => `<div class="leader-card" onclick="markAsViewed('${l.name}')"><div class="leader-image"><div class="leader-placeholder">${l.icon}</div></div><div class="leader-info"><h3>${l.name}</h3><div style="color: var(--text-muted); font-size: 0.85rem;">${l.dates}</div><div style="color: var(--text-secondary); margin: 0.5rem 0;">${l.title}</div><p style="color: var(--text-secondary); font-size: 0.9rem;">${l.desc}</p><div class="leader-achievements">${l.achievements.map(a => `<span>${a}</span>`).join('')}</div></div></div>`).join('');
    
    const searchInput = document.getElementById('leadersSearch');
    if (searchInput) searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll('.leader-card').forEach(card => {
            const name = card.querySelector('h3').textContent.toLowerCase();
            card.style.display = name.includes(query) ? 'block' : 'none';
        });
    });
}

function markAsViewed(name) {
    if (!state.viewedLeaders.includes(name)) {
        state.viewedLeaders.push(name);
        localStorage.setItem('viewedLeaders', JSON.stringify(state.viewedLeaders));
        state.xp += 5;
        localStorage.setItem('xp', state.xp.toString());
        updateProgress();
        updateStatsDisplay();
        showNotification(`+5 XP | Изучено: ${name}`, 'success');
    }
}

function initTimeline() {
    const container = document.getElementById('timelineContainer');
    if (!container) return;
    container.innerHTML = eventsData.map(e => `<div class="timeline-item ${e.period}"><div class="timeline-marker"></div><div class="timeline-content"><div class="timeline-year">${e.year}</div><div class="timeline-title">${e.title}</div><div class="timeline-description">${e.desc}</div><div class="timeline-context"><strong>Мировой контекст:</strong> ${e.context}</div><div class="timeline-actions"><button class="btn-icon" onclick="toggleFavorite('${e.title}', this)">⭐</button><button class="btn-icon" onclick="copyToClipboard('${e.title}')">📋</button></div></div></div>`).join('');
}

function toggleFavorite(title, btn) {
    const index = state.favorites.indexOf(title);
    if (index === -1) {
        state.favorites.push(title);
        btn.textContent = '⭐';
        state.xp += 2;
        showNotification('Добавлено в избранное! +2 XP', 'success');
    } else {
        state.favorites.splice(index, 1);
        btn.textContent = '☆';
        showNotification('Удалено из избранного', 'info');
    }
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    localStorage.setItem('xp', state.xp.toString());
    updateStatsDisplay();
}

function copyToClipboard(text) {
    navigator.clipboard?.writeText(text).then(() => showNotification('Скопировано!', 'success'));
}

function startFlashcards() {
    state.currentFlashcard = 0;
    state.flashcardsKnown = 0;
    const container = document.getElementById('flashcardsContainer');
    if (container) {
        container.style.display = 'block';
        container.scrollIntoView({ behavior: 'smooth' });
        showFlashcard();
    }
}

function showFlashcard() {
    const card = flashcardsData[state.currentFlashcard];
    const q = document.getElementById('flashcardQuestion');
    const a = document.getElementById('flashcardAnswer');
    const counter = document.getElementById('flashcardCounter');
    const flashcard = document.getElementById('currentFlashcard');
    if (q) q.textContent = card.q;
    if (a) a.textContent = card.a;
    if (counter) counter.textContent = `${state.currentFlashcard + 1}/${flashcardsData.length}`;
    if (flashcard) flashcard.classList.remove('flipped');
}

function flipCard() {
    const flashcard = document.getElementById('currentFlashcard');
    if (flashcard) flashcard.classList.toggle('flipped');
}

function nextCard() {
    state.currentFlashcard++;
    if (state.currentFlashcard >= flashcardsData.length) {
        state.currentFlashcard = 0;
        state.xp += 10;
        localStorage.setItem('xp', state.xp.toString());
        showNotification('Круг завершён! +10 XP', 'success');
        updateStatsDisplay();
    }
    showFlashcard();
}

function markAsKnown() {
    state.flashcardsKnown++;
    state.xp += 3;
    localStorage.setItem('xp', state.xp.toString());
    showNotification('Знаю! +3 XP', 'success');
    updateStatsDisplay();
    nextCard();
}

function startQuiz(mode) {
    state.currentQuestion = 0;
    state.score = 0;
    state.startTime = Date.now();
    document.getElementById('quizStart').style.display = 'none';
    document.getElementById('quizContent').style.display = 'block';
    if (state.quizTimer) clearInterval(state.quizTimer);
    state.quizTimer = setInterval(() => {
        const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
        const mins = Math.floor(elapsed / 60).toString().padStart(2, '0');
        const secs = (elapsed % 60).toString().padStart(2, '0');
        const timer = document.getElementById('timerCounter');
        if (timer) timer.textContent = `⏱️ ${mins}:${secs}`;
    }, 1000);
    showQuestion();
}

function showQuestion() {
    state.answered = false;
    const q = quizData[state.currentQuestion];
    const questionText = document.getElementById('questionText');
    const questionCounter = document.getElementById('questionCounter');
    const scoreCounter = document.getElementById('scoreCounter');
    const progressFill = document.getElementById('progressFill');
    if (questionText) questionText.textContent = q.q;
    if (questionCounter) questionCounter.textContent = `${state.currentQuestion + 1}/${quizData.length}`;
    if (scoreCounter) scoreCounter.textContent = `Баллы: ${state.score}`;
    if (progressFill) progressFill.style.width = `${(state.currentQuestion / quizData.length) * 100}%`;
    const answersGrid = document.getElementById('answersGrid');
    if (answersGrid) answersGrid.innerHTML = q.a.map((answer, i) => `<button class="answer-btn" onclick="selectAnswer(${i}, ${q.c}, this)">${answer}</button>`).join('');
}

function selectAnswer(selected, correct, btn) {
    if (state.answered) return;
    state.answered = true;
    const buttons = document.querySelectorAll('.answer-btn');
    if (selected === correct) {
        btn.classList.add('correct');
        state.score++;
        state.xp += 5;
    } else {
        btn.classList.add('wrong');
        if (buttons[correct]) buttons[correct].classList.add('correct');
    }
    const scoreCounter = document.getElementById('scoreCounter');
    if (scoreCounter) scoreCounter.textContent = `Баллы: ${state.score}`;
    localStorage.setItem('xp', state.xp.toString());
    updateStatsDisplay();
    setTimeout(() => {
        state.currentQuestion++;
        if (state.currentQuestion < quizData.length) showQuestion();
        else endQuiz();
    }, 1000);
}

function skipQuestion() {
    state.currentQuestion++;
    if (state.currentQuestion < quizData.length) showQuestion();
    else endQuiz();
}

function useHint() {
    const buttons = Array.from(document.querySelectorAll('.answer-btn'));
    const wrong = buttons.filter(b => !b.classList.contains('correct'));
    if (wrong.length > 1) {
        wrong[0].style.opacity = '0.3';
        wrong[0].style.pointerEvents = 'none';
    }
}

function endQuiz() {
    clearInterval(state.quizTimer);
    if (state.score > state.bestScore) {
        state.bestScore = state.score;
        localStorage.setItem('bestScore', state.bestScore.toString());
        state.xp += 50;
        showNotification('Новый рекорд! +50 XP', 'success');
    }
    const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
    const mins = Math.floor(elapsed / 60).toString().padStart(2, '0');
    const secs = (elapsed % 60).toString().padStart(2, '0');
    document.getElementById('questionCard').style.display = 'none';
    document.getElementById('quizResult').style.display = 'block';
    const resultScore = document.getElementById('resultScore');
    const correctCount = document.getElementById('correctCount');
    const wrongCount = document.getElementById('wrongCount');
    const timeTaken = document.getElementById('timeTaken');
    if (resultScore) resultScore.textContent = `${state.score}/30`;
    if (correctCount) correctCount.textContent = state.score;
    if (wrongCount) wrongCount.textContent = 30 - state.score;
    if (timeTaken) timeTaken.textContent = `${mins}:${secs}`;
    let icon, title, message;
    if (state.score >= 27) { icon = '🏆'; title = 'Великолепно!'; message = 'Готовы к ЦЭ!'; }
    else if (state.score >= 20) { icon = '🎯'; title = 'Хорошо!'; message = 'Можно лучше.'; }
    else if (state.score >= 15) { icon = '📚'; title = 'Нормально'; message = 'Повторите материал.'; }
    else { icon = '💪'; title = 'Упражняйтесь!'; message = 'Изучайте даты!'; }
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    if (resultIcon) resultIcon.textContent = icon;
    if (resultTitle) resultTitle.textContent = title;
    if (resultMessage) resultMessage.textContent = message;
}

function restartQuiz() {
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('questionCard').style.display = 'block';
    document.getElementById('quizStart').style.display = 'block';
}

function shareResult() {
    navigator.clipboard?.writeText(`Я набрал ${state.score}/30 в тесте по истории Беларуси!`);
    showNotification('Результат скопирован!', 'success');
}

function updateBestScore() {
    const el = document.getElementById('quizBestScore');
    if (el) el.textContent = state.bestScore;
    const display = document.getElementById('bestScoreDisplay');
    if (display) display.textContent = state.bestScore;
}

function showNotification(message, type = 'info') {
    const container = document.getElementById('notificationContainer');
    if (!container) return;
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `<span>${message}</span>`;
    container.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function updateScrollToTop() {
    const btn = document.getElementById('scrollToTop');
    if (btn) btn.classList.toggle('visible', window.scrollY > 500);
}

function checkStreak() {
    const today = new Date().toDateString();
    if (state.lastVisit !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (state.lastVisit === yesterday.toDateString()) state.streak++;
        else if (state.lastVisit !== today) state.streak = 1;
        state.lastVisit = today;
        localStorage.setItem('streak', state.streak.toString());
        localStorage.setItem('lastVisit', today);
    }
}

function updateStreak() {
    const el = document.getElementById('statStreak');
    if (el) el.textContent = state.streak;
}

function showAchievementsModal() {
    showNotification('Достижения в разработке! 🏆', 'info');
}

console.log('%c🇧🇾 История Беларуси | ЦЭ 2026 🇧🇾', 'font-size: 24px; font-weight: bold; color: #d4af37;');
console.log('%cВсе даты восстановлены! Удачи! 🎓', 'font-size: 16px;');
