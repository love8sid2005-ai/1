document.addEventListener('DOMContentLoaded', function() {
    // ========== КОНСТАНТЫ И КОНФИГУРАЦИЯ ==========
    const TELEGRAM_CONFIG = {
        API_ENDPOINT: "/secure/api/send-telegram.php",
        RATE_LIMIT_COUNT: 5,
        RATE_LIMIT_WINDOW_MS: 60 * 1000,
        MIN_FILL_TIME_MS: 2000
    };

    // ========== МОБИЛЬНОЕ МЕНЮ (Шапка и Навигация) ==========
    const menuToggle = document.getElementById('menuToggle');
    const header = document.querySelector('.header');
    const nav = document.querySelector('.nav');

    if (menuToggle) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
            document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : 'auto';
        });
    }

    if (nav) {
        // Закрытие меню при клике на ссылку
        document.querySelectorAll('.nav a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });

        // Закрытие меню при клике вне его
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // ========== ПЛАВНАЯ ПРОКРУТКА (Все ссылки с якорями) ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                // Закрытие мобильного меню при прокрутке
                if (window.innerWidth <= 768) {
                    if (menuToggle) menuToggle.classList.remove('active');
                    if (nav) nav.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
                
                // Плавная прокрутка
                window.scrollTo({
                    top: target.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== АНИМАЦИЯ ПРИ СКРОЛЛЕ (Все секции и карточки) ==========
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal', 'active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // ========== ФИКС ШАПКИ ПРИ СКРОЛЛЕ ==========
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            if (header) header.classList.add('scrolled');
        } else {
            if (header) header.classList.remove('scrolled');
        }
    });

    // ========== ИНИЦИАЛИЗАЦИЯ АНИМАЦИЙ СЕКЦИЙ ==========
    setTimeout(() => {
        document.querySelectorAll('.section').forEach((section, index) => {
            section.classList.add('reveal');
            setTimeout(() => {
                section.classList.add('active');
            }, index * 100);
        });
    }, 300);

    // Наблюдение за карточками
    document.querySelectorAll('.value-card, .advantage-card, .service-card, .equipment-card').forEach(card => {
        observer.observe(card);
    });

    // ========== ДАННЫЕ ДЛЯ УСЛУГ (Секция "Услуги") ==========
    const servicesData = [
        {
            id: 1,
            title: "Генеральная уборка коммерческих помещений",
            image: "images/service1.jpg",
            shortDesc: "Полная глубокая очистка всех зон объекта от сложных загрязнений.",
            fullDesc: `<div class="service-details"><h3>Комплексная генеральная уборка коммерческих объектов</h3><p><strong>Профессиональная генеральная уборка</strong> включает в себя полное восстановление санитарного состояния объекта после длительной эксплуатации или подготовку к запуску нового бизнеса.</p></div>`
        },
        {
            id: 2,
            title: "Ежедневная и поддерживающая уборка",
            image: "images/service2.jpg",
            shortDesc: "Системное поддержание чистоты по индивидуальному графику.",
            fullDesc: `<div class="service-details"><h3>Ежедневное и поддерживающее клининговое обслуживание</h3><p><strong>Комплексное решение для постоянного поддержания чистоты</strong> включает регулярную уборку всех типов помещений с учетом их специфики.</p></div>`
        },
        {
            id: 3,
            title: "Уборка офисов и рабочих пространств",
            image: "images/service3.jpg",
            shortDesc: "Комплексное обслуживание современных офисных помещений.",
            fullDesc: `<div class="service-details"><h3>Профессиональная уборка офисов и рабочих пространств</h3><p><strong>Специализированные решения для современных бизнес-сред</strong> включают не только поддержание чистоты, но и создание комфортной рабочей атмосферы.</p></div>`
        },
        {
            id: 4,
            title: "Клининг складов и логистических комплексов",
            image: "images/service4.jpg",
            shortDesc: "Промышленная чистка больших площадей и сложных покрытий.",
            fullDesc: `<div class="service-details"><h3>Промышленный клининг складов и логистических комплексов</h3><p><strong>Специализированные решения для объектов логистики</strong> учитывают требования техники безопасности, санитарных норм и специфики складской деятельности.</p></div>`
        },
        {
            id: 5,
            title: "Уборка бизнес-центров и административных объектов",
            image: "images/service5.jpg",
            shortDesc: "Премиальное обслуживание репрезентативных пространств.",
            fullDesc: `<div class="service-details"><h3>Премиальный клининг бизнес-центров класса А и административных зданий</h3><p><strong>Элитное обслуживание объектов деловой недвижимости</strong> направлено на поддержание высокого статуса и создание благоприятного имиджа.</p></div>`
        },
        {
            id: 6,
            title: "Клининговое обслуживание торговых площадей",
            image: "images/service8.jpg",
            shortDesc: "Чистота как конкурентное преимущество ритейла.",
            fullDesc: `<div class="service-details"><h3>Комплексное клининговое обслуживание торговых объектов</h3><p><strong>Специализированные решения для ритейла</strong> учитывают интенсивность потока покупателей, специфику товарных групп и требования к визуальному восприятию.</p></div>`
        },
        {
            id: 7,
            title: "Уборка автосалонов и дилерских центров",
            image: "images/service6.jpg",
            shortDesc: "Создание атмосферы премиального автомобильного сервиса.",
            fullDesc: `<div class="service-details"><h3>Экспертный клининг автосалонов и дилерских центров</h3><p><strong>Специализированное обслуживание автомобильного ритейла</strong> направлено на создание безупречного имиджа и поддержание стандартов премиальных брендов.</p></div>`
        },
        {
            id: 8,
            title: "Послестроительная уборка",
            image: "images/service7.jpg",
            shortDesc: "Превращение строительной площадки в готовое к использованию пространство.",
            fullDesc: `<div class="service-details"><h3>Комплексная послестроительная и послеремонтная уборка</h3><p><strong>Многоэтапная очистка объектов</strong> после завершения строительных или ремонтных работ включает удаление всех видов строительных загрязнений.</p></div>`
        },
        {
            id: 9,
            title: "Мытьё витрин, фасадов и сложных стеклянных конструкций",
            image: "images/service9.jpg",
            shortDesc: "Профессиональная очистка высотных и сложных остеклений.",
            fullDesc: `<div class="service-details"><h3>Промышленный альпинизм и высотные работы по очистке стеклянных конструкций</h3><p><strong>Специализированные услуги по мытью фасадов</strong> включают работы на любой высоте и сложности архитектурных форм.</p></div>`
        }
    ];

    // ========== ДАННЫЕ ДЛЯ ОБОРУДОВАНИЯ (Секция "Оборудование") ==========
    const equipmentData = [
        {
            id: 1,
            title: "Промышленные пылесосы и экстракторы",
            image: "images/equip1.jpg",
            shortDesc: "Профессиональные системы для глубокой очистки любых покрытий.",
            fullDesc: `<div class="equipment-details"><h3>Промышленные пылесосы и экстракторные системы</h3><p><strong>Высокопроизводительное оборудование</strong> для профессиональной уборки, обеспечивающее глубокую очистку ковровых покрытий, текстиля, мягкой мебели.</p></div>`
        },
        {
            id: 2,
            title: "Орбитальные и роторные машины",
            image: "images/equip2.jpg",
            shortDesc: "Профессиональное восстановление и полировка всех типов напольных покрытий.",
            fullDesc: `<div class="equipment-details"><h3>Орбитальные и роторные поломоечные машины</h3><p><strong>Специализированное оборудование</strong> для профессионального ухода за напольными покрытиями любого типа: от деликатной полировки мрамора и гранита до интенсивной очистки промышленных бетонных полов.</p></div>`
        },
        {
            id: 3,
            title: "Профессиональные моющие системы",
            image: "images/equip3.jpg",
            shortDesc: "Современные системы для эффективной и безопасной уборки с точной дозировкой химии.",
            fullDesc: `<div class="equipment-details"><h3>Профессиональные системы дозирования и моющие комплексы</h3><p><strong>Интеллектуальные системы</strong> для эффективной и экономичной уборки, обеспечивающие точную дозировку химических средств, оптимальный расход воды и безопасность для поверхностей и оператора.</p></div>`
        },
        {
            id: 4,
            title: "Скруббер-драйверы и поломоечные машины",
            image: "images/equip4.jpg",
            shortDesc: "Высокопроизводительное оборудование для автоматической уборки больших площадей.",
            fullDesc: `<div class="equipment-details"><h3>Автоматизированные скруббер-драйверы и промышленные поломоечные машины</h3><p><strong>Профессиональное оборудование</strong> для быстрой и эффективной уборки больших площадей с одновременной мойкой, сбором грязной воды и сушкой поверхности за один проход.</p></div>`
        }
    ];

    // ========== ДАННЫЕ ДЛЯ ОТЗЫВОВ (Секция "Отзывы") ==========
    const reviewsData = [
        { id: 1, name: "Александр Петров", position: "Директор по эксплуатации", company: "Крупная торговая сеть", text: "Сотрудничаем с «Чистым Миром» уже 3 года. Качество уборки всегда на высоте, персонал профессиональный. Особенно ценно, что работают в ночное время, не мешая посетителям. Рекомендую как надежного партнера.", rating: 5, date: "15.03.2024", avatar: "АП" },
        { id: 2, name: "Елена Смирнова", position: "Управляющая ТЦ", company: "Торговый комплекс", text: "Работаем с компанией более года. За это время ни одного нарекания! Всегда чисто, аккуратно, в срок. Менеджер оперативно решает любые вопросы. Цены адекватные за такое качество.", rating: 5, date: "28.02.2024", avatar: "ЕС" },
        { id: 3, name: "Дмитрий Козлов", position: "Директор склада", company: "Логистическая компания", text: "Специфика нашего склада требует особого подхода к уборке. Ребята из «Чистого Мира» справляются на отлично! Профессиональное оборудование, квалифицированные сотрудники. Планируем долгосрочное сотрудничество.", rating: 5, date: "12.02.2024", avatar: "ДК" },
        { id: 4, name: "Мария Иванова", position: "Офис-менеджер", company: "IT-компания", text: "Убирают наш офис на 1500 кв.м. уже второй год. Всегда идеальная чистота, приятные в общении сотрудники. Отдельное спасибо за экологичные средства — у сотрудников нет аллергии.", rating: 4, date: "05.02.2024", avatar: "МИ" },
        { id: 5, name: "Сергей Волков", position: "Директор по производству", company: "Производственное предприятие", text: "Сложный промышленный объект, высокие требования к чистоте. Команда «Чистого Мира» доказала свой профессионализм. Работают строго по графику, используют спецтехнику. Качество соответствует цене.", rating: 5, date: "22.01.2024", avatar: "СВ" },
        { id: 6, name: "Ольга Николаева", position: "Администратор", company: "Фитнес-центр", text: "Уборка в фитнес-центре — это особая задача с учетом потока людей и специфики помещений. Справились блестяще! Все зоны, включая душевые и бассейн, всегда в идеальном состоянии. Спасибо!", rating: 5, date: "14.01.2024", avatar: "ОН" },
        { id: 7, name: "Андрей Соколов", position: "Руководитель отдела", company: "Банковское учреждение", text: "Работаем с компанией с момента открытия нового офиса. Всегда безупречная чистота, ответственный подход. Особенно отметил бы слаженную работу в праздничные дни, когда уборка требовалась ежедневно.", rating: 5, date: "29.12.2023", avatar: "АС" },
        { id: 8, name: "Ирина Кузнецова", position: "Директор автосалона", company: "Автосалон премиум-класса", text: "В автосалоне чистота — это лицо компании. «Чистый Мир» поддерживает безупречный порядок уже 2 года. Машины всегда начисто вымыты, залы сияют. Персонал вежливый и аккуратный. Рекомендую!", rating: 5, date: "18.12.2023", avatar: "ИК" },
        { id: 9, name: "Владимир Морозов", position: "Управляющий", company: "Бизнес-центр", text: "Сервис на высшем уровне! Координация уборки 20 офисов, общая площадь 5000 кв.м. Все четко по графику, никаких нареканий от арендаторов. Персональный менеджер всегда на связи. Очень доволен.", rating: 5, date: "10.12.2023", avatar: "ВМ" },
        { id: 10, name: "Татьяна Павлова", position: "Директор", company: "Сеть ресторанов", text: "Уборка в ресторанах — это повышенные требования к санитарии. «Чистый Мир» работает с нами в 5 заведениях. Всегда соблюдают стандарты, используют профессиональную химию. Персонал обучен, работают качественно.", rating: 4, date: "03.12.2023", avatar: "ТП" }
    ];

    // ========== ГЕНЕРАЦИЯ КАРТОЧЕК УСЛУГ И ОБОРУДОВАНИЯ ==========
    const servicesContainer = document.getElementById('servicesContainer');
    const equipmentContainer = document.getElementById('equipmentContainer');

    function generateCards(data, container, type) {
        if (!container) return;
        
        container.innerHTML = '';
        data.forEach(item => {
            const card = document.createElement('div');
            card.className = type === 'service' ? 'service-card' : 'equipment-card';
            card.classList.add('reveal');
            card.innerHTML = `
                <div class="card-image">
                    <img src="${item.image}" alt="${item.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x250/1d2b64/ffffff?text=${encodeURIComponent(item.title.substring(0, 30))}'">
                </div>
                <div class="card-content">
                    <h3>${item.title}</h3>
                    <p>${item.shortDesc}</p>
                    <a href="#" class="card-link modal-open" data-id="${item.id}" data-type="${type}">
                        Подробнее <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            `;
            container.appendChild(card);
        });
        
        // Наблюдение за карточками
        container.querySelectorAll('.service-card, .equipment-card').forEach(card => {
            observer.observe(card);
        });
    }

    // ========== МОДАЛЬНОЕ ОКНО ДЛЯ КАРТОЧЕК УСЛУГ/ОБОРУДОВАНИЯ ==========
    const modalOverlay = document.getElementById('modalOverlay');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalText = document.getElementById('modalText');
    const modalClose = document.getElementById('modalClose');

    function openModal(item) {
        if (!item || !modalTitle || !modalText || !modalOverlay) return;
        
        modalTitle.textContent = item.title;
        modalText.innerHTML = item.fullDesc;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    // ========== СИСТЕМА ОТЗЫВОВ ==========
    let currentReviewIndex = 0;
    const totalReviews = reviewsData.length;
    let autoplayInterval;
    let isReviewTransitioning = false; // Флаг для предотвращения быстрых кликов

    function showReview(index) {
        // Защита от быстрых кликов
        if (isReviewTransitioning) return;
        isReviewTransitioning = true;
        
        const activeReview = document.getElementById('activeReview');
        const currentReview = reviewsData[index];
        
        if (!activeReview || !currentReview) {
            isReviewTransitioning = false;
            return;
        }
        
        // Удаляем старый отзыв
        const oldReview = activeReview.querySelector('.review-active');
        if (oldReview) {
            oldReview.classList.add('review-exit');
            setTimeout(() => {
                if (oldReview.parentNode === activeReview) {
                    oldReview.remove();
                }
            }, 600);
        }
        
        // Создаем новый отзыв
        const newReview = document.createElement('div');
        newReview.className = 'review-active';
        newReview.innerHTML = `
            <div class="review-content">
                <div class="review-quote">${currentReview.text}</div>
                <div class="review-author">
                    <div class="author-avatar">${currentReview.avatar}</div>
                    <div class="author-info">
                        <h4>${currentReview.name}</h4>
                        <p>${currentReview.position}</p>
                        <div class="review-rating">
                            ${'<i class="fas fa-star"></i>'.repeat(currentReview.rating)}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Добавляем новый отзыв после завершения анимации удаления
        setTimeout(() => {
            activeReview.appendChild(newReview);
            updateIndicators(index);
            document.getElementById('currentReview').textContent = index + 1;
            currentReviewIndex = index;
            isReviewTransitioning = false; // Снимаем блокировку
        }, 400);
    }

    function updateIndicators(activeIndex) {
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === activeIndex);
        });
    }

    function startAutoplay() {
        clearInterval(autoplayInterval);
        autoplayInterval = setInterval(() => {
            const nextIndex = (currentReviewIndex + 1) % totalReviews;
            showReview(nextIndex);
        }, 8000);
    }

    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }

    function initReviews() {
        const indicatorsContainer = document.getElementById('reviewIndicators');
        if (!indicatorsContainer) return;
        
        // Создаем индикаторы
        indicatorsContainer.innerHTML = '';
        reviewsData.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
            indicator.addEventListener('click', () => {
                if (index !== currentReviewIndex) {
                    showReview(index);
                    stopAutoplay();
                    startAutoplay();
                }
            });
            indicatorsContainer.appendChild(indicator);
        });
        
        // Показываем первый отзыв
        showReview(0);
        
        // Обработчики кнопок навигации
        const prevBtn = document.getElementById('prevReview');
        const nextBtn = document.getElementById('nextReview');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                const prevIndex = (currentReviewIndex - 1 + totalReviews) % totalReviews;
                showReview(prevIndex);
                stopAutoplay();
                startAutoplay();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                const nextIndex = (currentReviewIndex + 1) % totalReviews;
                showReview(nextIndex);
                stopAutoplay();
                startAutoplay();
            });
        }
        
        // Модальное окно со всеми отзывами
        const modal = document.getElementById('allReviewsModal');
        const openBtn = document.getElementById('viewAllReviews');
        const closeBtn = document.getElementById('closeReviewsModal');
        const grid = document.getElementById('allReviewsGrid');
        
        if (openBtn && modal && grid) {
            openBtn.addEventListener('click', () => {
                grid.innerHTML = '';
                reviewsData.forEach(review => {
                    const card = document.createElement('div');
                    card.className = 'all-review-card';
                    card.innerHTML = `
                        <div class="all-review-content">
                            <div class="all-review-quote">${review.text}</div>
                            <div class="all-review-author">
                                <div class="all-author-avatar">${review.avatar}</div>
                                <div class="all-author-info">
                                    <h4>${review.name}</h4>
                                    <p>${review.position}</p>
                                    <div class="all-review-rating">
                                        ${'<i class="fas fa-star"></i>'.repeat(review.rating)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                    grid.appendChild(card);
                });
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }
        
        if (closeBtn && modal) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        }
        
        // Автоплей при наведении/отведении мыши
        const activeWrapper = document.querySelector('.review-active-wrapper');
        if (activeWrapper) {
            activeWrapper.addEventListener('mouseenter', stopAutoplay);
            activeWrapper.addEventListener('mouseleave', startAutoplay);
        }
        
        startAutoplay();
    }

    // ========== КАЛЬКУЛЯТОР (Секция "Калькулятор") ==========
    const calculatorForm = document.getElementById('calculatorForm');
    const areaSlider = document.getElementById('areaSlider');
    const areaValue = document.getElementById('areaValue');
    const sliderTooltip = document.getElementById('sliderTooltip');

    // Инициализация слайдера площади
    if (areaSlider) {
        const updateSlider = () => {
            const value = areaSlider.value;
            const min = parseFloat(areaSlider.min);
            const max = parseFloat(areaSlider.max);
            const percent = ((value - min) / (max - min)) * 100;
            
            if (areaValue) areaValue.textContent = `${value} м²`;
            if (sliderTooltip) sliderTooltip.textContent = `${value} м²`;
            
            const tooltipPos = (percent / 100) * 100;
            if (sliderTooltip) sliderTooltip.style.setProperty('--slider-tooltip-pos', `${tooltipPos}%`);
            areaSlider.style.setProperty('--slider-progress', `${percent}%`);
        };

        areaSlider.addEventListener('input', updateSlider);
        updateSlider();

        // Кнопки быстрого выбора площади
        document.querySelectorAll('.quick-area-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const area = this.dataset.area;
                areaSlider.value = area;
                updateSlider();
                
                document.querySelectorAll('.quick-area-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                setTimeout(() => {
                    this.classList.remove('active');
                }, 1000);
            });
        });
    }

    // Прогресс-бар калькулятора
    const progressSteps = document.querySelectorAll('.progress-step');
    const progressLines = document.querySelectorAll('.progress-line');

    function updateProgress(currentStep) {
        progressSteps.forEach((step, index) => {
            if (index < currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });

        progressLines.forEach((line, index) => {
            if (index < currentStep - 1) {
                line.style.width = '100%';
            } else {
                line.style.width = '0';
            }
        });
    }

    // Валидация шагов калькулятора
    const nextButtons = document.querySelectorAll('.next-step');
    const prevButtons = document.querySelectorAll('.prev-step');

    nextButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentStep = this.closest('.form-step');
            const nextStepId = this.dataset.next;
            const nextStep = document.getElementById(nextStepId);
            
            if (!validateStep(currentStep.id)) {
                showStepError(currentStep.id);
                return;
            }
            
            currentStep.style.animation = 'slideOutLeft 0.5s ease';
            setTimeout(() => {
                currentStep.classList.remove('active');
                currentStep.style.animation = '';
                
                nextStep.classList.add('active');
                updateProgress(parseInt(nextStepId.replace('step', '')));
            }, 300);
        });
    });

    prevButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentStep = this.closest('.form-step');
            const prevStepId = this.dataset.prev;
            const prevStep = document.getElementById(prevStepId);
            
            currentStep.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                currentStep.classList.remove('active');
                currentStep.style.animation = '';
                
                prevStep.classList.add('active');
                updateProgress(parseInt(prevStepId.replace('step', '')));
            }, 300);
        });
    });

    function validateStep(stepId) {
        switch(stepId) {
            case 'step1':
                return document.querySelector('input[name="type"]:checked') !== null;
            case 'step2':
                return document.querySelector('input[name="frequency"]:checked') !== null;
            default:
                return false;
        }
    }

    function showStepError(stepId) {
        const step = document.getElementById(stepId);
        let errorEl = step.querySelector('.step-error');
        
        if (!errorEl) {
            errorEl = document.createElement('div');
            errorEl.className = 'step-error';
            errorEl.textContent = 'Пожалуйста, сделайте выбор';
            step.appendChild(errorEl);
            
            setTimeout(() => {
                errorEl.remove();
            }, 3000);
        }
    }

    // Обработка отправки калькулятора
    if (calculatorForm) {
        calculatorForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Формируем расчёт...';
            submitBtn.disabled = true;
            
            const formData = new FormData(this);
            const type = formData.get('type');
            const area = areaSlider ? areaSlider.value : 500;
            const frequency = formData.get('frequency');
            
            setTimeout(() => {
                showCalculationModal(type, area, frequency);
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // Показ модального окна с результатами калькулятора
    function showCalculationModal(type, area, frequency) {
        const calculatorModal = document.getElementById('calculatorModal');
        
        if (calculatorModal) {
            const modalType = document.getElementById('modalType');
            const modalArea = document.getElementById('modalArea');
            const modalFrequency = document.getElementById('modalFrequency');
            
            if (modalType) modalType.textContent = getTypeName(type);
            if (modalArea) modalArea.textContent = `${area} м²`;
            if (modalFrequency) modalFrequency.textContent = getFrequencyName(frequency);
            
            calculatorModal.dataset.calcData = JSON.stringify({
                type: type,
                area: area,
                frequency: frequency,
                timestamp: new Date().toISOString()
            });
            
            calculatorModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // Вспомогательные функции для калькулятора
    function getTypeName(val) {
        const types = { 
            office: 'Офис', 
            warehouse: 'Склад', 
            mall: 'Торговый центр', 
            production: 'Производство', 
            showroom: 'Автосалон' 
        };
        return types[val] || val;
    }

    function getFrequencyName(val) {
        const freq = { 
            'one-time': 'Разово', 
            daily: 'Ежедневно', 
            weekly: 'Еженедельно' 
        };
        return freq[val] || val;
    }

    // Обновление кнопок при изменении выбора в калькуляторе
    document.querySelectorAll('input[name="type"], input[name="frequency"]').forEach(input => {
        input.addEventListener('change', function() {
            const step = this.closest('.form-step');
            const nextBtn = step.querySelector('.next-step');
            if (nextBtn) {
                nextBtn.disabled = !validateStep(step.id);
            }
        });
    });

    // ========== СИСТЕМА УВЕДОМЛЕНИЙ ==========
    function sanitizeText(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = String(text);
        return div.innerHTML;
    }

    function showNotification(message, type = 'info') {
        let notification = document.getElementById('notification');
        if (!notification) {
            notification = document.createElement('div');
            notification.id = 'notification';
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 16px 20px;
                border-radius: 12px;
                color: white;
                z-index: 3000;
                opacity: 0;
                transform: translateY(-20px);
                transition: all 0.4s ease;
                box-shadow: var(--shadow-medium);
                font-family: 'Montserrat', sans-serif;
                font-size: 15px;
                max-width: 360px;
                backdrop-filter: blur(6px);
            `;
            document.body.appendChild(notification);
        }

        if (type === 'success') {
            notification.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
            notification.style.borderLeft = '4px solid #2e7d32';
        } else if (type === 'error') {
            notification.style.background = 'linear-gradient(135deg, #f44336, #d32f2f)';
            notification.style.borderLeft = '4px solid #b71c1c';
        } else {
            notification.style.background = 'rgba(26, 54, 93, 0.95)';
            notification.style.borderLeft = '4px solid var(--clr-text-accent)';
        }

        notification.innerHTML = `<div style="display:flex;gap:12px;align-items:center">
            <span style="font-size:20px">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
            <div>${sanitizeText(message)}</div>
        </div>`;

        requestAnimationFrame(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateY(0)';
        });

        clearTimeout(notification._timeout);
        notification._timeout = setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(-20px)';
        }, 5000);
    }

    // ========== TELEGRAM ИНТЕГРАЦИЯ (Формы) ==========
    async function sendToTelegram(data) {
        try {
            const response = await fetch(TELEGRAM_CONFIG.API_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
                credentials: 'same-origin'
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            
            const result = await response.json();
            return result.success;
            
        } catch (error) {
            console.error('Ошибка отправки в Telegram:', error);
            showNotification('Ошибка отправки. Позвоните нам напрямую.', 'error');
            return false;
        }
    }

    // Обработка формы контактов (Секция "Контакты")
    function setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (!contactForm) return;

        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Проверка honeypot поля
            const honeypot = document.getElementById('honeypot_confirm');
            if (honeypot && honeypot.value) {
                console.log('Обнаружена попытка спама');
                return;
            }
            
            const formData = new FormData(this);
            const name = formData.get('name')?.trim() || '';
            const phone = formData.get('phone')?.trim() || '';
            const message = formData.get('message')?.trim() || '';
            
            // Валидация
            if (!name || name.length < 2) {
                showNotification('Пожалуйста, введите корректное имя (минимум 2 символа)', 'error');
                return;
            }
            
            if (!phone || !/^[\+]?[78][\s\(]?\d{3}[\)\s]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/.test(phone.replace(/[\s\-\(\)]/g, ''))) {
                showNotification('Пожалуйста, введите корректный номер телефона', 'error');
                return;
            }
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
            submitBtn.disabled = true;
            
            const requestData = {
                source: 'contact',
                name: name,
                phone: phone,
                message: message || '—',
                timestamp: new Date().toISOString()
            };
            
            try {
                const telegramSent = await sendToTelegram(requestData);
                
                if (telegramSent) {
                    showNotification('Заявка отправлена! Мы свяжемся с вами в течение 15 минут.', 'success');
                    contactForm.reset();
                    showSuccessModal('Спасибо! Ваша заявка принята. Мы свяжемся с вами в течение 15 минут.');
                } else {
                    showNotification('Ошибка отправки. Попробуйте еще раз.', 'error');
                }
            } catch (error) {
                console.error('Ошибка:', error);
                showNotification('Произошла ошибка. Пожалуйста, попробуйте позже.', 'error');
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // Обработка формы калькулятора - обновление ссылок мессенджеров
    function setupCalculatorFormLinks() {
        const calculatorModal = document.getElementById('calculatorModal');
        
        const updateWhatsAppLink = () => {
            if (calculatorModal && calculatorModal.dataset.calcData) {
                const calcData = JSON.parse(calculatorModal.dataset.calcData);
                const message = encodeURIComponent(`Здравствуйте! Интересует расчет для:\nТип: ${getTypeName(calcData.type)}\nПлощадь: ${calcData.area} м²\nЧастота: ${getFrequencyName(calcData.frequency)}`);
                
                const whatsappBtn = document.querySelector('.messenger-btn.whatsapp');
                if (whatsappBtn) {
                    whatsappBtn.href = `https://wa.me/79999999999?text=${message}`;
                }
            }
        };

        if (calculatorModal) {
            const modalObserver = new MutationObserver(() => {
                if (calculatorModal.classList.contains('active')) {
                    updateWhatsAppLink();
                }
            });

            modalObserver.observe(calculatorModal, { attributes: true, attributeFilter: ['class'] });
        }
    }

    // ========== МОДАЛЬНЫЕ ОКНА УСПЕХА ==========
    function showSuccessModal(message) {
        const successModal = document.getElementById('successModal');
        const successMessage = document.getElementById('successMessage');
        
        if (successMessage) successMessage.textContent = message;
        if (successModal) {
            successModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // Обработка закрытия успешного модального окна
    const closeSuccessModal = document.getElementById('closeSuccessModal');
    const successModal = document.getElementById('successModal');

    if (closeSuccessModal && successModal) {
        closeSuccessModal.addEventListener('click', () => {
            successModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Обработка закрытия модального окна калькулятора
    const closeCalculatorModal = document.getElementById('closeCalculatorModal');
    const calculatorModal = document.getElementById('calculatorModal');

    if (closeCalculatorModal && calculatorModal) {
        closeCalculatorModal.addEventListener('click', () => {
            calculatorModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        
        calculatorModal.addEventListener('click', (e) => {
            if (e.target === calculatorModal) {
                calculatorModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // ========== АНИМИРОВАННЫЙ СЧЕТЧИК СТАТИСТИКИ (Секция "О компании") ==========
    function initStatisticsCounter() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        if (statNumbers.length === 0) return;
        
        // Устанавливаем фиксированные размеры для предотвращения скачков
        statNumbers.forEach(number => {
            const container = number.closest('.stat-item');
            if (container) {
                const computedStyle = window.getComputedStyle(container);
                container.style.minWidth = computedStyle.width;
                container.style.minHeight = computedStyle.height;
            }
            
            number.style.display = 'inline-block';
            number.style.minWidth = '80px';
            number.style.textAlign = 'center';
        });
        
        function animateCounter(element, target) {
            const isPercentage = element.textContent.includes('%');
            const start = 0;
            const duration = 2000;
            const startTime = performance.now();
            
            function updateValue(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                let currentValue;
                
                if (isPercentage) {
                    currentValue = (start + easeProgress * (target - start)).toFixed(1);
                    element.textContent = currentValue + '%';
                } else {
                    currentValue = Math.floor(start + easeProgress * (target - start));
                    element.textContent = currentValue.toLocaleString('ru-RU');
                }
                
                if (progress < 1) {
                    requestAnimationFrame(updateValue);
                } else {
                    element.textContent = isPercentage ? target.toFixed(1) + '%' : target.toLocaleString('ru-RU');
                    element.classList.add('completed');
                    setTimeout(() => element.classList.remove('completed'), 500);
                }
            }
            
            requestAnimationFrame(updateValue);
        }
        
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const statNumber = entry.target;
                    
                    if (!statNumber.classList.contains('animated')) {
                        statNumber.classList.add('animated');
                        
                        const targetValue = parseFloat(statNumber.getAttribute('data-target'));
                        
                        setTimeout(() => {
                            animateCounter(statNumber, targetValue);
                        }, 500);
                    }
                    
                    statsObserver.unobserve(statNumber);
                }
            });
        }, {
            threshold: 0.5,
            rootMargin: '0px 0px -50px 0px'
        });
        
        statNumbers.forEach((number, index) => {
            const isPercentage = number.textContent.includes('%');
            number.textContent = isPercentage ? '0%' : '0';
            
            const parentItem = number.closest('.stat-item');
            if (parentItem) {
                parentItem.style.backfaceVisibility = 'hidden';
                parentItem.style.transform = 'translateZ(0)';
            }
            
            setTimeout(() => {
                statsObserver.observe(number);
            }, index * 200);
        });
    }

    // ========== ОБРАБОТЧИКИ СОБЫТИЙ ==========
    // Обработчик для открытия модальных окон карточек
    document.addEventListener('click', (e) => {
        const modalOpen = e.target.closest('.modal-open');
        if (modalOpen) {
            e.preventDefault();
            const id = parseInt(modalOpen.dataset.id);
            const type = modalOpen.dataset.type;
            const data = type === 'service' ? servicesData : equipmentData;
            const item = data.find(i => i.id === id);
            openModal(item);
        }
        
        // Закрытие модальных окон
        if (e.target === modalOverlay || e.target === modalClose || 
            e.target.classList.contains('modal-close')) {
            closeModal();
        }
    });

    // Закрытие модальных окон по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modalOverlay && modalOverlay.classList.contains('active')) {
                closeModal();
            }
            
            if (calculatorModal && calculatorModal.classList.contains('active')) {
                calculatorModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
            
            if (successModal && successModal.classList.contains('active')) {
                successModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
            
            const allReviewsModal = document.getElementById('allReviewsModal');
            if (allReviewsModal && allReviewsModal.classList.contains('active')) {
                allReviewsModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }
    });

    // ========== ДОПОЛНИТЕЛЬНЫЕ УЛУЧШЕНИЯ ==========
    // Добавление UTM-меток к ссылкам мессенджеров
    document.querySelectorAll('a[href*="whatsapp"], a[href*="telegram"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const url = new URL(this.href);
            url.searchParams.set('utm_source', 'website');
            url.searchParams.set('utm_medium', 'messenger');
            url.searchParams.set('utm_campaign', 'contact');
            this.href = url.toString();
        });
    });

    // Эффект наведения на кнопки
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Предзагрузка критических ресурсов
    function preloadCriticalResources() {
        const criticalImages = [
            'images/service1.jpg',
            'images/equip1.jpg',
            'images/about.jpg'
        ];
        
        criticalImages.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }

    // ========== ИНИЦИАЛИЗАЦИЯ ВСЕХ КОМПОНЕНТОВ ==========
    setTimeout(() => {
        // Генерация карточек услуг и оборудования
        if (servicesContainer) generateCards(servicesData, servicesContainer, 'service');
        if (equipmentContainer) generateCards(equipmentData, equipmentContainer, 'equipment');
        
        // Инициализация системы отзывов
        initReviews();
        
        // Инициализация счетчика статистики
        initStatisticsCounter();
        
        // Инициализация форм
        setupContactForm();
        setupCalculatorFormLinks();
        
        // Инициализация прогресс-бара калькулятора
        updateProgress(1);
        
        // Предзагрузка ресурсов
        preloadCriticalResources();
        
        console.log('Сайт "Чистый Мир" успешно загружен. Все системы инициализированы.');
    }, 100);
});