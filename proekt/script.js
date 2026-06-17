// =============================================
// 1. БУРГЕР-МЕНЮ
// =============================================
const burger = document.getElementById('burger');
const menu = document.querySelector('.header__menu');

burger.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// =============================================
// 2. ПЛАВНАЯ НАВИГАЦИЯ ПО ЯКОРЯМ
// =============================================
document.querySelectorAll('.header__link, .hero__btn').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                menu.classList.remove('active');
            }
        }
    });
});

// =============================================
// 3. ФОРМА ОБРАТНОЙ СВЯЗИ
// =============================================
const form = document.getElementById('contact-form');
const statusDiv = document.getElementById('form-status');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (!name || !phone) {
        statusDiv.textContent = '⚠️ Заполните имя и телефон!';
        statusDiv.style.color = '#e74c3c';
        return;
    }

    statusDiv.textContent = '⏳ Отправка...';
    statusDiv.style.color = '#f39c12';

    setTimeout(() => {
        statusDiv.textContent = '✅ Заявка отправлена! Мы свяжемся с вами.';
        statusDiv.style.color = '#27ae60';
        form.reset();
    }, 1500);
});

// =============================================
// 4. МОДАЛЬНЫЕ ОКНА (ДОП. СТРАНИЦЫ УСЛУГ)
// =============================================
// Данные для каждой услуги
const serviceData = {
    'diagnostika': {
        title: 'Компьютерная диагностика',
        description: `
            <p>Полная проверка всех систем автомобиля с помощью современного диагностического оборудования.</p>
            <h3>Что входит в диагностику?</h3>
            <ul>
                <li>Считывание ошибок ECU (двигатель, АКПП, ABS)</li>
                <li>Проверка датчиков и исполнительных механизмов</li>
                <li>Анализ работы топливной системы</li>
                <li>Тест аккумулятора и генератора</li>
                <li>Проверка подвески на вибростенде</li>
            </ul>
            <h3>Почему это важно?</h3>
            <p>Ранняя диагностика помогает избежать дорогостоящего ремонта и увеличивает ресурс автомобиля.</p>
            <div class="modal__price">от 1 500 ₽</div>
            <br>
            <button class="modal__btn-back" onclick="closeModal()">← Назад к услугам</button>
        `
    },
    'shinomontazh': {
        title: 'Шиномонтаж и балансировка',
        description: `
            <p>Профессиональный шиномонтаж на современном оборудовании. Работаем с любыми типами шин.</p>
            <h3>Наши услуги по шиномонтажу:</h3>
            <ul>
                <li>Сезонная смена шин (лето/зима)</li>
                <li>Балансировка колес (статическая и динамическая)</li>
                <li>Ремонт проколов и боковых порезов</li>
                <li>Восстановление шин (вулканизация)</li>
                <li>Хранение шин в отапливаемом складе</li>
            </ul>
            <h3>Гарантия качества</h3>
            <p>Используем только сертифицированное оборудование и расходные материалы. Даём гарантию 1 год на все виды работ.</p>
            <div class="modal__price">от 800 ₽ / колесо</div>
            <br>
            <button class="modal__btn-back" onclick="closeModal()">← Назад к услугам</button>
        `
    },
    'zamenamasla': {
        title: 'Замена масла и фильтров',
        description: `
            <p>Быстрая и качественная замена моторного и трансмиссионного масла с полной промывкой системы.</p>
            <h3>Что входит в услугу:</h3>
            <ul>
                <li>Замена моторного масла (любые бренды)</li>
                <li>Замена масляного и воздушного фильтра</li>
                <li>Замена топливного фильтра (по необходимости)</li>
                <li>Промывка двигателя специальным составом</li>
                <li>Замена масла в АКПП и вариаторе</li>
            </ul>
            <h3>Используем масла:</h3>
            <p>Castrol, Mobil, Shell, Motul, Liqui Moly и другие премиум-бренды.</p>
            <div class="modal__price">от 2 500 ₽</div>
            <br>
            <button class="modal__btn-back" onclick="closeModal()">← Назад к услугам</button>
        `
    },
    'remontkhodovoy': {
        title: 'Ремонт ходовой части',
        description: `
            <p>Качественный ремонт подвески и ходовой части на профессиональном стенде сход-развал.</p>
            <h3>Виды работ:</h3>
            <ul>
                <li>Замена амортизаторов и стоек стабилизатора</li>
                <li>Замена рычагов и сайлентблоков</li>
                <li>Замена шаровых опор и рулевых тяг</li>
                <li>Полная замена передней/задней подвески</li>
                <li>Регулировка развал-схождения (3D стенд)</li>
            </ul>
            <h3>Преимущества работы с нами:</h3>
            <p>Используем только оригинальные запчасти и качественные аналоги. Даём гарантию 6 месяцев на все работы.</p>
            <div class="modal__price">от 3 000 ₽</div>
            <br>
            <button class="modal__btn-back" onclick="closeModal()">← Назад к услугам</button>
        `
    }
};

// Получаем элементы модалки
const modal = document.getElementById('serviceModal');
const modalBody = document.getElementById('modalBody');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');

// Функция открытия модалки
function openService(serviceKey) {
    const data = serviceData[serviceKey];
    if (!data) return;

    // Заполняем контент
    modalBody.innerHTML = `
        <h2>${data.title}</h2>
        ${data.description}
    `;

    // Показываем окно
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // запрещаем скролл фона
}

// Функция закрытия модалки
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // возвращаем скролл
}

// Закрытие по крестику
modalClose.addEventListener('click', closeModal);

// Закрытие по оверлею (клик на фон)
modalOverlay.addEventListener('click', closeModal);

// Закрытие по клавише ESC
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// =============================================
// 5. НАВЕШИВАЕМ СОБЫТИЯ НА КАРТОЧКИ УСЛУГ
// =============================================
// Добавляем data-атрибуты к карточкам услуг прямо в JS
document.addEventListener('DOMContentLoaded', function () {
    const cards = document.querySelectorAll('.service-card');
    const keys = ['diagnostika', 'shinomontazh', 'zamenamasla', 'remontkhodovoy'];

    cards.forEach((card, index) => {
        if (index < keys.length) {
            const key = keys[index];
            card.style.cursor = 'pointer';
            card.addEventListener('click', function () {
                openService(key);
            });
        }
    });
});

// =============================================
// 6. КАРТА (если используете Яндекс или Leaflet)
// =============================================
// Оставьте здесь вашу реализацию карты из предыдущего шага
// Либо используйте iframe-вариант
