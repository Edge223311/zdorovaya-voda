/**
 * Скрипт для лендинга доставки воды
 */

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // Мобильное меню
    // ========================================
    const burger = document.querySelector('.header__burger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu__close');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');
    const mobileMenuOverlay = document.querySelector('.mobile-menu__overlay');

    function toggleMenu() {
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    function closeMenu() {
        burger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (burger) {
        burger.addEventListener('click', toggleMenu);
    }

    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMenu);
    }

    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', closeMenu);
    }

    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // ========================================
    // Слайдер бутылей (упрощённый - одна картинка с 3D эффектом)
    // ========================================
    // 3D эффект уже реализован выше

    // ========================================
    // Счётчик бутылей
    // ========================================
    const minusBtn = document.querySelector('.bottle-counter__btn--minus');
    const plusBtn = document.querySelector('.bottle-counter__btn--plus');
    const bottleCountEl = document.getElementById('bottleCount');
    const totalPriceEl = document.getElementById('totalPrice');
    const formBottleCountEl = document.getElementById('formBottleCount');

    const PRICE_PER_BOTTLE = 250;
    let bottleCount = 1;
    const MIN_BOTTLES = 1;
    const MAX_BOTTLES = 20;

    function updateCounter() {
        if (bottleCountEl) {
            bottleCountEl.textContent = bottleCount;
        }
        if (totalPriceEl) {
            totalPriceEl.textContent = (bottleCount * PRICE_PER_BOTTLE).toLocaleString('ru-RU');
        }
        if (formBottleCountEl) {
            formBottleCountEl.textContent = bottleCount;
        }
    }

    if (minusBtn) {
        minusBtn.addEventListener('click', () => {
            if (bottleCount > MIN_BOTTLES) {
                bottleCount--;
                updateCounter();
            }
        });
    }

    if (plusBtn) {
        plusBtn.addEventListener('click', () => {
            if (bottleCount < MAX_BOTTLES) {
                bottleCount++;
                updateCounter();
            }
        });
    }

    // ========================================
    // Маска телефона и эффект тряски
    // ========================================
    const phoneInput = document.getElementById('phone');
    const phoneNumberDisplay = document.getElementById('phoneNumberDisplay');
    const phoneVisual = document.getElementById('phoneVisual');

    // ========================================
    // Автозаполнение адресов
    // ========================================
    const addressInput = document.getElementById('address');
    const addressSuggestions = document.getElementById('addressSuggestions');
    
    // Все города России (крупные и средние)
    const cities = [
        'Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань',
        'Нижний Новгород', 'Челябинск', 'Самара', 'Омск', 'Ростов-на-Дону',
        'Уфа', 'Красноярск', 'Воронеж', 'Пермь', 'Волгоград',
        'Краснодар', 'Саратов', 'Тюмень', 'Тольятти', 'Ижевск',
        'Барнаул', 'Ульяновск', 'Иркутск', 'Хабаровск', 'Ярославль',
        'Владивосток', 'Махачкала', 'Томск', 'Оренбург', 'Кемерово',
        'Новокузнецк', 'Рязань', 'Астрахань', 'Пенза', 'Липецк',
        'Киров', 'Чебоксары', 'Тула', 'Калининград', 'Курск',
        'Севастополь', 'Сочи', 'Ставрополь', 'Улан-Удэ', 'Тверь',
        'Магнитогорск', 'Иваново', 'Брянск', 'Белгород', 'Сургут',
        'Владимир', 'Нижний Тагил', 'Архангельск', 'Чита', 'Калуга',
        'Смоленск', 'Курган', 'Орёл', 'Вологда', 'Саранск',
        'Якутск', 'Мурманск', 'Петрозаводск', 'Псков', 'Благовещенск',
        'Кострома', 'Новороссийск', 'Таганрог', 'Нальчик', 'Йошкар-Ола',
        'Сыктывкар', 'Абакан', 'Грозный', 'Элиста', 'Майкоп',
        'Петропавловск-Камчатский', 'Южно-Сахалинск', 'Анадырь', 'Нарьян-Мар', 'Салехард',
        'Ханты-Мансийск', 'Ямал', 'Тобольск', 'Сургут', 'Нижневартовск',
        'Нефтеюганск', 'Новый Уренгой', 'Норильск', 'Ачинск', 'Канск',
        'Златоуст', 'Миасс', 'Каменск-Уральский', 'Первоуральск', 'Сергиев Посад',
        'Щёлково', 'Подольск', 'Химки', 'Мытищи', 'Королёв',
        'Люберцы', 'Красногорск', 'Одинцово', 'Домодедово', 'Жуковский',
        'Пушкино', 'Раменское', 'Серпухов', 'Орехово-Зуево', 'Ногинск',
        'Клин', 'Дмитров', 'Воскресенск', 'Коломна', 'Истра',
        'Чехов', 'Ступино', 'Егорьевск', 'Наро-Фоминск', 'Павловский Посад',
        'Лобня', 'Долгопрудный', 'Реутов', 'Котельники', 'Дзержинский',
        'Лыткарино', 'Фрязино', 'Протвино', 'Пущино', 'Черноголовка',
        'Дубна', 'Троицк', 'Щербинка', 'Молодёжный', 'Видное',
        'Апрелевка', 'Кубинка', 'Голицыно', 'Звенигород', 'Руза',
        'Можайск', 'Верея', 'Уваровка', 'Тучково', 'Дорохово',
        'Аткарск', 'Балаково', 'Балашиха', 'Бердск', 'Бийск',
        'Волжский', 'Вольск', 'Гатчина', 'Дербент', 'Елец',
        'Железногорск', 'Зеленодольск', 'Камышин', 'Каспийск', 'Ковров',
        'Копейск', 'Красногорск', 'Кызыл', 'Ленинск-Кузнецкий', 'Люберцы',
        'Мичуринск', 'Муром', 'Мытищи', 'Набережные Челны', 'Назрань',
        'Невинномысск', 'Нефтекамск', 'Новомосковск', 'Новочебоксарск', 'Новочеркасск',
        'Новошахтинск', 'Ноябрьск', 'Обнинск', 'Одинцово', 'Октябрьский',
        'Орехово-Зуево', 'Орск', 'Пятигорск', 'Рубцовск', 'Рыбинск',
        'Салават', 'Сергиев Посад', 'Серпухов', 'Сызрань', 'Сыктывкар',
        'Таганрог', 'Тамбов', 'Тобольск', 'Уссурийск', 'Усть-Илимск',
        'Хасавюрт', 'Химки', 'Электросталь', 'Энгельс', 'Южноуральск',
        'Ангарск', 'Братск', 'Нижнекамск', 'Альметьевск', 'Прокопьевск',
        'Рыбинск', 'Бийск', 'Ставрополь', 'Дзержинск', 'Шахты',
        'Волгодонск', 'Новочеркасск', 'Каменск-Шахтинский', 'Батайск', 'Азов',
        'Новошахтинск', 'Гуково', 'Донецк', 'Зверево', 'Красный Сулин',
        'Армавир', 'Белореченск', 'Ейск', 'Кропоткин', 'Лабинск',
        'Невинномысск', 'Минеральные Воды', 'Георгиевск', 'Будённовск', 'Михайловск',
        'Кисловодск', 'Пятигорск', 'Ессентуки', 'Железноводск', 'Лермонтов',
        'Нальчик', 'Прохладный', 'Баксан', 'Майский', 'Чегем',
        'Магас', 'Карабулак', 'Малгобек', 'Сунжа', 'Гудермес',
        'Шали', 'Аргун', 'Урус-Мартан', 'Курчалой', 'Ножай-Юрт',
        'Элиста', 'Городовиковск', 'Лагань', 'Ипатово', 'Светлоград',
        'Зеленокумск', 'Благодарный', 'Буденновск', 'Светлоград', 'Новоалександровск',
        'Изобильный', 'Нефтекумск', 'Новопавловск', 'Лермонтов', 'Пятигорск'
    ];
    
    // Популярные улицы для всех городов
    const commonStreets = [
        'ул. Ленина', 'ул. Советская', 'ул. Кирова', 'ул. Гагарина', 'ул. Пушкина',
        'ул. Горького', 'ул. Чехова', 'ул. Гоголя', 'ул. Мира', 'ул. Октябрьская',
        'ул. Комсомольская', 'ул. Первомайская', 'ул. Калинина', 'ул. Карла Маркса',
        'ул. Энгельса', 'ул. Свердлова', 'ул. Дзержинского', 'ул. Фрунзе', 'ул. Чапаева',
        'ул. Куйбышева', 'ул. Пионерская', 'ул. Школьная', 'ул. Садовая', 'ул. Лесная',
        'ул. Полевая', 'ул. Луговая', 'ул. Зелёная', 'ул. Новая', 'ул. Строителей',
        'пр. Ленина', 'пр. Мира', 'пр. Победы', 'пр. Советский', 'пр. Комсомольский',
        'пер. Школьный', 'пер. Больничный', 'пер. Почтовый', 'ул. Молодёжная', 'ул. Набережная',
        // Дополнительные улицы
        'ул. Трудовая', 'ул. Промышленная', 'ул. Транспортная', 'ул. Энергетиков', 'ул. Космонавтов',
        'ул. Металлургов', 'ул. Шахтёров', 'ул. Железнодорожная', 'ул. Заводская', 'ул. Индустриальная',
        'ул. Сибирская', 'ул. Московская', 'ул. Волгоградская', 'ул. Донская', 'ул. Уральская',
        'ул. Северная', 'ул. Южная', 'ул. Восточная', 'ул. Западная', 'ул. Центральная',
        'ул. Речная', 'ул. Озёрная', 'ул. Горная', 'ул. Степная', 'ул. Тихая',
        'ул. Спокойная', 'ул. Светлая', 'ул. Радужная', 'ул. Праздничная', 'ул. Юбилейная',
        'ул. 50 лет Октября', 'ул. 50 лет ВЛКСМ', 'ул. 60 лет Октября', 'ул. 9 Мая', 'ул. День Победы',
        'ул. Интернациональная', 'ул. Дружбы', 'ул. Единства', 'ул. Согласия', 'ул. Мира',
        'бульвар Мира', 'бульвар Победы', 'тупик Школьный', 'тупик Больничный', 'проезд Строителей'
    ];
    
    // Улицы для Кемерово (конкретные)
    const kemerovoStreets = [
        'ул. Новогодняя', 'пр. Октябрьский', 'пр. Советский', 'ул. Ленина', 'ул. Кирова',
        'ул. Весенняя', 'ул. Лесная', 'ул. Гагарина', 'ул. Тухачевского', 'ул. Демьяна Бедного',
        'ул. Карболитовская', 'ул. Инициативная', 'ул. Терешковой', 'ул. Челюскинцев', 'ул. Орджоникидзе',
        'ул. Матросова', 'ул. Островского', 'ул. Лермонтова', 'ул. Гоголя', 'ул. Чехова',
        'ул. Пушкина', 'ул. Советская', 'ул. Комсомольская', 'ул. Красноармейская', 'ул. Троицкая',
        'ул. Сарыгина', 'ул. Ноградская', 'ул. Волгоградская', 'ул. Баумана', 'ул. Космическая',
        'ул. Рукавишникова', 'ул. Инициативная', 'ул. Спортивная', 'ул. Парковая', 'ул. Речная',
        'ул. Заводская', 'ул. Пролетарская', 'ул. Революционная', 'ул. Рабочая', 'ул. Крестьянская',
        'ул. Мичурина', 'ул. Чкалова', 'ул. Фрунзе', 'ул. Куйбышева', 'ул. Свердлова',
        'ул. Дзержинского', 'ул. Урицкого', 'ул. Володарского', 'ул. Розы Люксембург', 'ул. Карла Либкнехта',
        'пр. Шахтёров', 'пр. Молодёжи', 'пр. Химиков', 'пр. Кузнецкий', 'пр. Металлургов',
        'бульвар Строителей', 'бульвар Героев', 'пер. Весенний', 'пер. Новогодний', 'пер. Зимний'
    ];
    
    // Улицы для Новокузнецка
    const novokuznetskStreets = [
        'пр. Металлургов', 'пр. Строителей', 'пр. Архитекторов', 'ул. Кирова', 'ул. Климасенко',
        'ул. Покрышкина', 'ул. Зорге', 'ул. Мира', 'ул. Ленина', 'ул. Орджоникидзе',
        'ул. Тольятти', 'ул. Циолковского', 'ул. Гагарина', 'ул. Хлебная', 'ул. Суворова',
        'ул. Пирогова', 'ул. Лермонтова', 'ул. Гоголя', 'ул. Чехова', 'ул. Пушкина'
    ];
    
    // Номера домов
    const houseNumbers = [
        '1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
        '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
        '21', '22', '23', '24', '25', '26', '27', '28', '29', '30',
        '32', '34', '36', '38', '40', '42', '44', '46', '48', '50',
        '52', '54', '56', '58', '60', '62', '64', '66', '68', '70',
        '72', '74', '76', '78', '80', '82', '84', '86', '88', '90',
        '92', '94', '96', '98', '100', '102', '104', '106', '108', '110',
        '1а', '1б', '1в', '2а', '2б', '3а', '3б', '4а', '5а', '6а',
        '7а', '8а', '9а', '10а', '11а', '12а', '13а', '14а', '15а', '16а',
        '1 к. 1', '1 к. 2', '2 к. 1', '3 к. 1', '5 к. 1', '7 к. 1', '9 к. 1', '11 к. 1',
        'д. 1', 'д. 5', 'д. 10', 'д. 15', 'д. 20', 'д. 25', 'д. 30', 'д. 35', 'д. 40', 'д. 45'
    ];
    
    // Корпуса и строения
    const buildings = [
        '', ' корп. 1', ' корп. 2', ' корп. 3', ' стр. 1', ' стр. 2', ' лит. А', ' лит. Б'
    ];
    
    // Формируем полный список адресов
    let allAddresses = [];
    
    // Специальные адреса для Кемерово (в приоритете)
    kemerovoStreets.forEach(street => {
        allAddresses.push(`Кемерово, ${street}`);
        // С номерами домов
        houseNumbers.slice(0, 20).forEach(house => {
            const building = buildings[Math.floor(Math.random() * buildings.length)];
            allAddresses.push(`Кемерово, ${street}, д. ${house}${building}`);
        });
    });
    
    // Конкретно адрес который нужен
    allAddresses.push('Кемерово, ул. Новогодняя, д. 18');
    allAddresses.push('Кемерово, ул. Новогодняя, д. 18 корп. 1');
    allAddresses.push('Кемерово, ул. Новогодняя, д. 18 стр. 1');
    allAddresses.push('Кемерово, ул. Новогодняя 18');
    allAddresses.push('ул. Новогодняя, д. 18');
    allAddresses.push('ул. Новогодняя 18');
    allAddresses.push('Новогодняя 18');
    allAddresses.push('Новогодняя, д. 18');
    
    // Для Новокузнецка
    novokuznetskStreets.forEach(street => {
        allAddresses.push(`Новокузнецк, ${street}`);
        houseNumbers.slice(0, 15).forEach(house => {
            allAddresses.push(`Новокузнецк, ${street}, д. ${house}`);
        });
    });
    
    // Города + улицы + дома
    cities.forEach(city => {
        // Просто город
        allAddresses.push(city);
        // Город с областью
        allAddresses.push(`${city}ская область`);
        
        // Популярные улицы в городе с номерами домов
        const selectedStreets = commonStreets.sort(() => 0.5 - Math.random()).slice(0, 10);
        selectedStreets.forEach(street => {
            // Улица без номера
            allAddresses.push(`${city}, ${street}`);
            
            // Улица с номерами домов (выбираем случайные 15 номеров)
            const selectedHouses = houseNumbers.sort(() => 0.5 - Math.random()).slice(0, 15);
            selectedHouses.forEach(house => {
                const selectedBuilding = buildings[Math.floor(Math.random() * buildings.length)];
                allAddresses.push(`${city}, ${street}, д. ${house}${selectedBuilding}`);
            });
        });
    });
    
    // Дополнительные полные адреса
    const additionalAddresses = [
        'ул. Ленина, д. 1', 'ул. Ленина, д. 10', 'ул. Ленина, д. 25', 'ул. Ленина, д. 50',
        'ул. Советская, д. 5', 'ул. Советская, д. 15', 'ул. Советская, д. 30',
        'ул. Кирова, д. 8', 'ул. Кирова, д. 20', 'ул. Кирова, д. 45',
        'пр. Мира, д. 12', 'пр. Мира, д. 36', 'пр. Мира, д. 72',
        'ул. Гагарина, д. 3', 'ул. Гагарина, д. 17', 'ул. Гагарина, д. 88',
        'ул. Пушкина, д. 7', 'ул. Пушкина, д. 21', 'ул. Пушкина, д. 63',
        'пер. Школьный, д. 2', 'пер. Школьный, д. 5', 'пер. Школьный, д. 9',
        // Просто улицы с домами (без города)
        'ул. Ленина, д. 1', 'ул. Ленина, д. 5', 'ул. Ленина, д. 10', 'ул. Ленина, д. 15',
        'ул. Ленина, д. 20', 'ул. Ленина, д. 25', 'ул. Ленина, д. 30', 'ул. Ленина, д. 100',
        'ул. Советская, д. 1', 'ул. Советская, д. 7', 'ул. Советская, д. 12', 'ул. Советская, д. 45',
        'ул. Кирова, д. 3', 'ул. Кирова, д. 9', 'ул. Кирова, д. 18', 'ул. Кирова, д. 67',
        'ул. Гагарина, д. 2', 'ул. Гагарина, д. 11', 'ул. Гагарина, д. 24', 'ул. Гагарина, д. 99',
        'ул. Мира, д. 4', 'ул. Мира, д. 16', 'ул. Мира, д. 33', 'ул. Мира, д. 77',
        'ул. Пушкина, д. 6', 'ул. Пушкина, д. 14', 'ул. Пушкина, д. 28', 'ул. Пушкина, д. 55',
        'ул. Гоголя, д. 1', 'ул. Гоголя, д. 8', 'ул. Гоголя, д. 19', 'ул. Гоголя, д. 42',
        'ул. Чехова, д. 5', 'ул. Чехова, д. 13', 'ул. Чехова, д. 27', 'ул. Чехова, д. 81',
        'ул. Горького, д. 2', 'ул. Горького, д. 10', 'ул. Горького, д. 35', 'ул. Горького, д. 60',
        'ул. Октябрьская, д. 1', 'ул. Октябрьская, д. 9', 'ул. Октябрьская, д. 22', 'ул. Октябрьская, д. 48',
        'ул. Первомайская, д. 3', 'ул. Первомайская, д. 15', 'ул. Первомайская, д. 37', 'ул. Первомайская, д. 70',
        'ул. Комсомольская, д. 4', 'ул. Комсомольская, д. 12', 'ул. Комсомольская, д. 29', 'ул. Комсомольская, д. 55',
        'ул. Калинина, д. 6', 'ул. Калинина, д. 18', 'ул. Калинина, д. 41', 'ул. Калинина, д. 88',
        'ул. Новая, д. 1', 'ул. Новая, д. 5', 'ул. Новая, д. 12', 'ул. Новая, д. 25',
        'ул. Зелёная, д. 2', 'ул. Зелёная, д. 8', 'ул. Зелёная, д. 17', 'ул. Зелёная, д. 33',
        'ул. Садовая, д. 3', 'ул. Садовая, д. 11', 'ул. Садовая, д. 24', 'ул. Садовая, д. 50',
        'ул. Лесная, д. 1', 'ул. Лесная, д. 7', 'ул. Лесная, д. 19', 'ул. Лесная, д. 40',
        'ул. Полевая, д. 2', 'ул. Полевая, д. 9', 'ул. Полевая, д. 16', 'ул. Полевая, д. 28',
        'ул. Луговая, д. 4', 'ул. Луговая, д. 13', 'ул. Луговая, д. 27', 'ул. Луговая, д. 45',
        'ул. Строителей, д. 1', 'ул. Строителей, д. 10', 'ул. Строителей, д. 23', 'ул. Строителей, д. 66',
        'ул. Молодёжная, д. 5', 'ул. Молодёжная, д. 14', 'ул. Молодёжная, д. 31', 'ул. Молодёжная, д. 58',
        'пр. Ленина, д. 10', 'пр. Ленина, д. 25', 'пр. Ленина, д. 50', 'пр. Ленина, д. 100',
        'пр. Мира, д. 15', 'пр. Мира, д. 30', 'пр. Мира, д. 60', 'пр. Мира, д. 90',
        'пр. Победы, д. 5', 'пр. Победы, д. 20', 'пр. Победы, д. 45', 'пр. Победы, д. 80',
        'пер. Школьный, д. 1', 'пер. Школьный, д. 3', 'пер. Школьный, д. 7', 'пер. Школьный, д. 12',
        'пер. Почтовый, д. 2', 'пер. Почтовый, д. 5', 'пер. Почтовый, д. 9', 'пер. Почтовый, д. 15',
        'пер. Больничный, д. 1', 'пер. Больничный, д. 4', 'пер. Больничный, д. 8', 'пер. Больничный, д. 11'
    ];
    
    allAddresses = [...allAddresses, ...additionalAddresses];
    
    // Убираем дубликаты и сортируем
    allAddresses = [...new Set(allAddresses)].sort();
    
    if (addressInput && addressSuggestions) {
        let debounceTimer;
        
        addressInput.addEventListener('input', function() {
            const value = this.value.trim();
            
            clearTimeout(debounceTimer);
            
            if (value.length < 2) {
                addressSuggestions.classList.remove('active');
                return;
            }
            
            debounceTimer = setTimeout(() => {
                showSuggestions(value);
            }, 200);
        });
        
        addressInput.addEventListener('focus', function() {
            if (this.value.trim().length >= 2) {
                showSuggestions(this.value.trim());
            }
        });
        
        addressInput.addEventListener('blur', function() {
            setTimeout(() => {
                addressSuggestions.classList.remove('active');
            }, 200);
        });
        
        function showSuggestions(query) {
            const queryLower = query.toLowerCase().trim();
            
            // Разбиваем запрос на слова для поиска по любому слову
            const queryWords = queryLower.split(/\s+/).filter(word => word.length > 0);
            
            // Фильтруем адреса - ищем совпадения по любому слову
            const filtered = allAddresses.filter(addr => {
                const addrLower = addr.toLowerCase();
                // Если запрос из одного слова - ищем простое вхождение
                if (queryWords.length === 1) {
                    return addrLower.includes(queryWords[0]);
                }
                // Если несколько слов - все должны найтись в адресе
                return queryWords.every(word => addrLower.includes(word));
            }).slice(0, 10);
            
            if (filtered.length === 0) {
                addressSuggestions.classList.remove('active');
                return;
            }
            
            addressSuggestions.innerHTML = filtered.map(addr => `
                <div class="address-suggestion-item" data-address="${addr}">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                    <span>${addr}</span>
                </div>
            `).join('');
            
            addressSuggestions.classList.add('active');
            
            // Обработка клика по подсказке
            const items = addressSuggestions.querySelectorAll('.address-suggestion-item');
            items.forEach(item => {
                item.addEventListener('click', function() {
                    addressInput.value = this.dataset.address;
                    addressSuggestions.classList.remove('active');
                });
            });
        }
    }

    if (phoneInput) {
        // Форматирование телефона
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                if (value[0] === '7' || value[0] === '8') {
                    value = value.substring(1);
                }
                if (value.length > 10) {
                    value = value.substring(0, 10);
                }
            }

            let formatted = '+7';
            if (value.length > 0) {
                formatted += ' (' + value.substring(0, 3);
            }
            if (value.length > 3) {
                formatted += ') ' + value.substring(3, 6);
            }
            if (value.length > 6) {
                formatted += '-' + value.substring(6, 8);
            }
            if (value.length > 8) {
                formatted += '-' + value.substring(8, 10);
            }

            e.target.value = formatted;

            // Обновляем отображение номера над формой
            if (phoneNumberDisplay) {
                if (value.length > 0) {
                    phoneNumberDisplay.textContent = formatted;
                    phoneNumberDisplay.classList.add('highlight');
                    setTimeout(() => {
                        phoneNumberDisplay.classList.remove('highlight');
                    }, 300);
                } else {
                    phoneNumberDisplay.textContent = '+7 (___) ___-__-__';
                }
            }

            // Эффект тряски телефона при вводе
            if (phoneVisual && value.length > 0) {
                phoneVisual.classList.add('shake');
                setTimeout(() => {
                    phoneVisual.classList.remove('shake');
                }, 500);
            }
        });

        // Очистка при фокусе
        phoneInput.addEventListener('focus', function() {
            if (this.value === '+7 (___) ___-__-__' || this.value === '') {
                this.value = '+7 (';
            }
        });

        // Валидация при потере фокуса
        phoneInput.addEventListener('blur', function() {
            if (this.value.length < 18) { // Минимальная длина полного номера
                this.value = '';
                if (phoneNumberDisplay) {
                    phoneNumberDisplay.textContent = '+7 (___) ___-__-__';
                }
            }
        });
    }

    // ========================================
    // Аккордеон FAQ
    // ========================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-item__header');
        if (header) {
            header.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Закрываем все остальные
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });

                // Переключаем текущий
                item.classList.toggle('active');
            });
        }
    });

    // ========================================
    // Обработка формы
    // ========================================
    const orderForm = document.getElementById('orderForm');
    const successModal = document.getElementById('successModal');
    const modalClose = document.querySelector('.modal__close');
    const modalOverlay = document.querySelector('.modal__overlay');

    function openModal() {
        if (successModal) {
            successModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal() {
        if (successModal) {
            successModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Собираем данные формы
            const formData = new FormData(orderForm);
            const data = {
                name: formData.get('name'),
                phone: formData.get('phone'),
                address: formData.get('address'),
                bottles: bottleCount,
                timestamp: new Date().toISOString()
            };

            // Валидация
            if (!data.name || !data.phone || data.phone.length < 18) {
                alert('Пожалуйста, заполните имя и номер телефона');
                return;
            }
            
            if (!data.address || data.address.trim().length < 5) {
                alert('Пожалуйста, заполните адрес доставки');
                addressInput.focus();
                return;
            }

            // Здесь можно отправить данные на сервер
            console.log('Данные заказа:', data);

            // Показываем модальное окно успеха
            openModal();

            // Очищаем форму
            orderForm.reset();
            if (phoneNumberDisplay) {
                phoneNumberDisplay.textContent = '+7 (___) ___-__-__';
            }
        });
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // Закрытие модального окна по ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && successModal && successModal.classList.contains('active')) {
            closeModal();
        }
    });

    // ========================================
    // Плавный скролл к якорям
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ========================================
    // Анимация при скролле
    // ========================================
    const fadeElements = document.querySelectorAll('.step-card, .certificate-card, .faq-item');

    function checkFade() {
        const triggerBottom = window.innerHeight * 0.85;

        fadeElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            
            if (elementTop < triggerBottom) {
                el.classList.add('visible');
            }
        });
    }

    // Запускаем при загрузке и при скролле
    window.addEventListener('scroll', checkFade);
    checkFade();

    // ========================================
    // Изменение шапки при скролле
    // ========================================
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
        }

        lastScroll = currentScroll;
    });

    // ========================================
    // Инициализация
    // ========================================
    console.log('Лендинг доставки воды загружен');
});
