    const EXERCISE_DATABASE = {
        "Грудь": [
            { name: "Жим штанги лежа", defaultMeta: "3 × 10–12 повт." },
            { name: "Жим гантелей на наклонной скамье", defaultMeta: "3 × 12 повт." },
            { name: "Отжимания на брусьях", defaultMeta: "3 × макс. раз" },
            { name: "Сведение рук в кроссовере", defaultMeta: "3 × 15 повт." }
        ],
        "Спина": [
            { name: "Подтягивания на турнике", defaultMeta: "3 × 8–10 повт." },
            { name: "Тяга вертикального блока", defaultMeta: "3 × 12 повт." },
            { name: "Тяга штанги в наклоне", defaultMeta: "3 × 10 повт." },
            { name: "Тяга горизонтального блока", defaultMeta: "3 × 12 повт." },
            { name: "Гиперэкстензия", defaultMeta: "3 × 15 повт." }
        ],
        "Ноги (Квадрицепс / Ягодицы)": [
            { name: "Приседания со штангой", defaultMeta: "3 × 10 повт." },
            { name: "Жим ногами в тренажере", defaultMeta: "3 × 12 повт." },
            { name: "Выпады с гантелями", defaultMeta: "3 × 12 раз на ногу" },
            { name: "Разгибание ног в тренажере", defaultMeta: "3 × 15 повт." }
        ],
        "Ноги (Бицепс бедра / Икры)": [
            { name: "Румынская тяга с гантелями/штангой", defaultMeta: "3 × 10–12 повт." },
            { name: "Сгибание ног в тренажере", defaultMeta: "3 × 12–15 повт." },
            { name: "Подъемы на икры стоя", defaultMeta: "4 × 15–20 повт." }
        ],
        "Плечи": [
            { name: "Армейский жим стоя", defaultMeta: "3 × 10 повт." },
            { name: "Жим гантелей сидя", defaultMeta: "3 × 12 повт." },
            { name: "Махи гантелями в стороны (средняя дельта)", defaultMeta: "3 × 15 повт." },
            { name: "Махи в наклоне на заднюю дельту", defaultMeta: "3 × 15 повт." }
        ],
        "Руки (Бицепс / Трицепс)": [
            { name: "Подъем штанги на бицепс", defaultMeta: "3 × 12 повт." },
            { name: "Молотки с гантелями", defaultMeta: "3 × 12 повт." },
            { name: "Разгибание рук на верхнем блоке (трицепс)", defaultMeta: "3 × 12 повт." },
            { name: "Французский жим лежа", defaultMeta: "3 × 10 повт." }
        ],
        "Пресс / Кора": [
            { name: "Скручивания на полу", defaultMeta: "3 × 20 повт." },
            { name: "Подъем ног в висе", defaultMeta: "3 × 12–15 повт." },
            { name: "Планка классическая", defaultMeta: "3 подходов по 1 мин." }
        ],
        "Классика": [
            { name: "Тренбалон", defaultMeta: "" },
        ]
    };

    const DEFAULT_PLAN = {
        "mon": { name: "Пн", title: "Понедельник", type: "workout", items: [
            { id: "ap-mon-1", name: "Приседания со штангой", meta: "3 × 10–12 повт.", completed: false },
            { id: "ap-mon-2", name: "Жим гантелей на скамье", meta: "3 × 10–12 повт.", completed: false },
            { id: "ap-mon-3", name: "Тяга вертикального блока", meta: "3 × 12 повт.", completed: false },
            { id: "ap-mon-4", name: "Сгибание ног в тренажере", meta: "3 × 12–15 повт.", completed: false }
        ]},
        "tue": { name: "Вт", title: "Вторник", type: "rest", items: [
            { id: "ap-tue-1", name: "Кайфун", meta: "Сон от 7.5 ч • 8 000+ шагов", completed: false }
        ]},
        "wed": { name: "Ср", title: "Среда", type: "workout", items: [
            { id: "ap-wed-1", name: "Румынская тяга", meta: "3 × 10–12 повт.", completed: false },
            { id: "ap-wed-2", name: "Тяга горизонтального блока", meta: "3 × 12 повт.", completed: false },
            { id: "ap-wed-3", name: "Жим ногами в тренажере", meta: "3 × 10–12 повт.", completed: false }
        ]},
        "thu": { name: "Чт", title: "Четверг", type: "rest", items: [
            { id: "ap-thu-1", name: "Живем - живем", meta: "Ресурсы ЦНС и синтез белка", completed: false }
        ]},
        "fri": { name: "Пт", title: "Пятница", type: "workout", items: [
            { id: "ap-fri-1", name: "Выпады назад с гантелями", meta: "3 × 10 раз на ногу", completed: false },
            { id: "ap-fri-2", name: "Жим гантелей на наклонной скамье", meta: "3 × 12 повт.", completed: false }
        ]},
        "sat-sun": { name: "Сб-Вс", title: "Суббота и Воскресенье", type: "rest", items: [
            { id: "ap-sat-sun-1", name: "Пиво", meta: "Прогулки на природе, баня", completed: false }
        ]}
    };

    let userPlan = {};

    function loadPlanData() {
        const saved = localStorage.getItem('recomposition_user_plan_2026');
        if (saved) { userPlan = JSON.parse(saved); } else { userPlan = JSON.parse(JSON.stringify(DEFAULT_PLAN)); savePlanData(); }
    }

    function savePlanData() { localStorage.setItem('recomposition_user_plan_2026', JSON.stringify(userPlan)); }

    function renderTabs() {
        const selector = document.getElementById('main-day-selector');
        const activeTab = document.querySelector('.day-tab.active');
        const activeDayKey = activeTab ? activeTab.getAttribute('data-day') : null;

        selector.innerHTML = '';
        Object.keys(userPlan).forEach(dayKey => {
            const dayData = userPlan[dayKey];
            let emoji = dayData.type === 'workout' ? '🏋️‍♂️' : (dayKey === 'sat-sun' ? '🍻' : '☕️');
            const tab = document.createElement('div');
            tab.className = `day-tab ${activeDayKey === dayKey ? 'active' : ''}`;
            tab.setAttribute('data-day', dayKey);
            tab.setAttribute('data-type', dayData.type);
            tab.innerHTML = `<span class="tab-day-name">${dayData.name}</span><span class="tab-status">${emoji}</span>`;
            selector.appendChild(tab);
        });

        document.querySelectorAll('.day-tab').forEach(tab => {
            tab.addEventListener('click', () => window.switchDay(tab));
        });
    }

    function renderCards() {
        const container = document.getElementById('day-cards-container');
        container.innerHTML = '';

        Object.keys(userPlan).forEach(dayKey => {
            const dayData = userPlan[dayKey];
            const isRest = dayData.type === 'rest';
            const card = document.createElement('div');
            card.className = `day-card ${isRest ? 'rest-day-card' : ''}`;
            card.id = `card-${dayKey}`;

            let gridItemsHtml = '';
            dayData.items.forEach(item => {
                gridItemsHtml += `
                    <div class="exercise-widget ${item.completed ? 'completed' : ''}" data-item-id="${item.id}" data-day-key="${dayKey}">
                        <input type="checkbox" class="widget-checkbox" ${item.completed ? 'checked' : ''}>
                        <div class="widget-top">
                            <span class="widget-name">${item.name}</span>
                            <div class="widget-ring"></div>
                        </div>
                        <div class="widget-bottom">
                            <span class="widget-meta">${item.meta}</span>
                            <button class="btn-delete-widget" title="Удалить">✕</button>
                        </div>
                    </div>
                `;
            });

            card.innerHTML = `
                <div class="day-header">
                    <h2 class="day-title">${dayData.title}</h2>
                    <div class="header-actions">
                        <div class="type-toggle-container">
                            <button class="type-toggle-btn ${!isRest ? 'active-workout' : ''}" data-day="${dayKey}" data-target-type="workout">Трен</button>
                            <button class="type-toggle-btn ${isRest ? 'active-rest' : ''}" data-day="${dayKey}" data-target-type="rest">Отдых</button>
                        </div>
                        <button class="btn-add-exercise" data-day="${dayKey}">+ Добавить</button>
                    </div>
                </div>
                <div class="exercise-grid">${gridItemsHtml}</div>
            `;
            container.appendChild(card);
        });
        attachEvents();
    }

    function attachEvents() {
        document.querySelectorAll('.exercise-widget').forEach(widget => {
            widget.addEventListener('click', (e) => {
                if (e.target.classList.contains('btn-delete-widget')) return;
                const dayKey = widget.getAttribute('data-day-key');
                const itemId = widget.getAttribute('data-item-id');
                const checkbox = widget.querySelector('.widget-checkbox');
                checkbox.checked = !checkbox.checked;
                const item = userPlan[dayKey].items.find(i => i.id === itemId);
                if (item) {
                    item.completed = checkbox.checked;
                    widget.classList.toggle('completed', checkbox.checked);
                    savePlanData(); updateProgressBar();
                }
            });
        });

        document.querySelectorAll('.btn-delete-widget').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const widget = btn.closest('.exercise-widget');
                const dayKey = widget.getAttribute('data-day-key');
                const itemId = widget.getAttribute('data-item-id');
                userPlan[dayKey].items = userPlan[dayKey].items.filter(i => i.id !== itemId);
                savePlanData(); renderCards(); updateProgressBar(); restoreActiveState();
            });
        });

        document.querySelectorAll('.btn-add-exercise').forEach(btn => {
            btn.addEventListener('click', () => openModal(btn.getAttribute('data-day')));
        });

        document.querySelectorAll('.type-toggle-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const dayKey = btn.getAttribute('data-day');
                const newType = btn.getAttribute('data-target-type');
                if (userPlan[dayKey].type === newType) return;
                userPlan[dayKey].type = newType;
                savePlanData(); renderTabs(); renderCards(); restoreActiveState();
                const activeTab = document.querySelector('.day-tab.active');
                if (window.moveSlider) window.moveSlider(activeTab);
            });
        });
    }

    function restoreActiveState() {
        const activeTab = document.querySelector('.day-tab.active');
        if (activeTab) {
            const card = document.getElementById(`card-${activeTab.getAttribute('data-day')}`);
            if (card) card.classList.add('active', 'show');
        }
    }

    const modal = document.getElementById('modal-container');
    const inputName = document.getElementById('input-name');
    const inputMeta = document.getElementById('input-meta');
    const formDayId = document.getElementById('form-day-id');
    const dbSearchInput = document.getElementById('db-search-input');

    function openModal(dayKey) {
        formDayId.value = dayKey;
        document.getElementById('modal-title').textContent = `Добавить в день: ${userPlan[dayKey].title}`;
        inputName.value = ''; inputMeta.value = ''; dbSearchInput.value = '';
        
        switchModalTab('tab-db');
        renderDatabaseList();

        modal.classList.add('active');
        dbSearchInput.focus();
    }
    
    function closeModal() { modal.classList.remove('active'); }
    document.getElementById('btn-cancel').addEventListener('click', closeModal);

    function switchModalTab(targetTabId) {
        document.querySelectorAll('.modal-tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-target') === targetTabId);
        });
        document.querySelectorAll('.modal-tab-body').forEach(body => {
            body.classList.toggle('active', body.id === targetTabId);
        });
    }

    document.querySelectorAll('.modal-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchModalTab(btn.getAttribute('data-target')));
    });

    function renderDatabaseList(filterText = '') {
        const container = document.getElementById('db-list-container');
        container.innerHTML = '';
        const search = filterText.toLowerCase().trim();

        Object.keys(EXERCISE_DATABASE).forEach(category => {
            const isCategoryMatched = category.toLowerCase().includes(search);
            
            const exercises = isCategoryMatched 
                ? EXERCISE_DATABASE[category] 
                : EXERCISE_DATABASE[category].filter(ex => ex.name.toLowerCase().includes(search));
            
            if (exercises.length === 0) return;

            const catTitle = document.createElement('div');
            catTitle.className = 'db-category-title';
            catTitle.textContent = category;
            container.appendChild(catTitle);

            exercises.forEach(ex => {
                const item = document.createElement('div');
                item.className = 'db-item';
                item.innerHTML = `
                    <span>${ex.name}</span>
                    <span class="db-item-meta">${ex.defaultMeta}</span>
                `;
                item.addEventListener('click', () => {
                    addNewExercise(ex.name, ex.defaultMeta);
                });
                container.appendChild(item);
            });
        });
    }

    dbSearchInput.addEventListener('input', (e) => renderDatabaseList(e.target.value));

    function addNewExercise(name, meta) {
        const dayKey = formDayId.value;
        userPlan[dayKey].items.push({
            id: 'ex-' + Date.now() + Math.random().toString(36).substr(2, 4),
            name: name,
            meta: meta || "Без параметров",
            completed: false
        });
        savePlanData(); renderCards(); updateProgressBar(); restoreActiveState(); closeModal();
    }

    document.getElementById('btn-submit').addEventListener('click', () => {
        const name = inputName.value.trim();
        const meta = inputMeta.value.trim();
        if (!name) { inputName.style.borderColor = '#ff3b30'; return; }
        addNewExercise(name, meta);
    });

    function updateProgressBar() {
        let total = 0, checkedCount = 0;
        Object.keys(userPlan).forEach(dayKey => {
            userPlan[dayKey].items.forEach(item => { total++; if (item.completed) checkedCount++; });
        });
        const percentage = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
        document.getElementById('progress-bar').style.width = `${percentage}%`;
        document.getElementById('progress-percent').textContent = `${percentage}%`;
    }

    document.addEventListener('DOMContentLoaded', () => {
        loadPlanData(); renderTabs(); renderCards();

        const themeBtn = document.getElementById('theme-btn');
        const themeIcon = document.getElementById('theme-icon');
        const themeText = document.getElementById('theme-text');
        const sliderIndicator = document.getElementById('slider-indicator');

        let isDragging = false, startX = 0, currentLeft = 0, activeTabWidth = 0;

        window.moveSlider = function(activeTab) {
            if (isDragging || !activeTab) return;
            const tabRect = activeTab.getBoundingClientRect();
            const wrapperRect = activeTab.parentElement.getBoundingClientRect();
            const leftPosition = tabRect.left - wrapperRect.left;
            activeTabWidth = tabRect.width;
            sliderIndicator.style.width = `${activeTabWidth}px`;
            sliderIndicator.style.transform = `translateX(${leftPosition}px)`;
            updateSliderStyle(activeTab);
        }

        function updateSliderStyle(tab) {
            if(tab.getAttribute('data-type') === 'rest') {
                sliderIndicator.classList.remove('workout-style'); sliderIndicator.classList.add('rest-style');
            } else {
                sliderIndicator.classList.remove('rest-style'); sliderIndicator.classList.add('workout-style');
            }
        }

        window.switchDay = function(targetTab) {
            const targetDay = targetTab.getAttribute('data-day');
            const targetCard = document.getElementById(`card-${targetDay}`);
            if (!targetCard) return;

            document.querySelectorAll('.day-tab').forEach(t => t.classList.remove('active'));
            targetTab.classList.add('active');
            sliderIndicator.style.transition = 'width 0.45s cubic-bezier(0.25, 1, 0.5, 1), transform 0.45s cubic-bezier(0.25, 1, 0.5, 1)';
            window.moveSlider(targetTab);

            document.querySelectorAll('.day-card').forEach(card => {
                if (card.classList.contains('active')) {
                    card.classList.remove('show'); setTimeout(() => card.classList.remove('active'), 200);
                }
            });
            setTimeout(() => {
                targetCard.classList.add('active'); requestAnimationFrame(() => targetCard.classList.add('show'));
            }, 200);
        }

        sliderIndicator.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            isDragging = true; sliderIndicator.setPointerCapture(e.pointerId); sliderIndicator.style.transition = 'none';
            const wrapperRect = sliderIndicator.parentElement.getBoundingClientRect();
            currentLeft = sliderIndicator.getBoundingClientRect().left - wrapperRect.left;
            startX = e.clientX; e.preventDefault(); 
        });

        sliderIndicator.addEventListener('pointermove', (e) => {
            if (!isDragging) return;
            let newLeft = currentLeft + (e.clientX - startX);
            const wrapperRect = sliderIndicator.parentElement.getBoundingClientRect();
            const maxLeft = wrapperRect.width - activeTabWidth - 12;
            if (newLeft < 6) newLeft = 6; if (newLeft > maxLeft) newLeft = maxLeft;
            sliderIndicator.style.transform = `translateX(${newLeft}px)`;
            
            const indicatorCenter = newLeft + (activeTabWidth / 2);
            let closestTab = document.querySelectorAll('.day-tab')[0], minDistance = Infinity;
            document.querySelectorAll('.day-tab').forEach(tab => {
                const tabCenter = (tab.getBoundingClientRect().left - wrapperRect.left) + (tab.getBoundingClientRect().width / 2);
                const distance = Math.abs(indicatorCenter - tabCenter);
                if (distance < minDistance) { minDistance = distance; closestTab = tab; }
            });
            updateSliderStyle(closestTab);
        });

        sliderIndicator.addEventListener('pointerup', (e) => {
            if (!isDragging) return; isDragging = false; sliderIndicator.releasePointerCapture(e.pointerId);
            const wrapperRect = sliderIndicator.parentElement.getBoundingClientRect();
            const currentIndicatorCenter = (sliderIndicator.getBoundingClientRect().left - wrapperRect.left) + (activeTabWidth / 2);
            let targetTab = document.querySelectorAll('.day-tab')[0], minDistance = Infinity;
            document.querySelectorAll('.day-tab').forEach(tab => {
                const tabCenter = (tab.getBoundingClientRect().left - wrapperRect.left) + (tab.getBoundingClientRect().width / 2);
                const distance = Math.abs(currentIndicatorCenter - tabCenter);
                if (distance < minDistance) { minDistance = distance; targetTab = tab; }
            });
            window.switchDay(targetTab);
        });

        window.addEventListener('resize', () => window.moveSlider(document.querySelector('.day-tab.active')));

        function setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme); localStorage.setItem('apple-theme', theme);
            themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙'; themeText.textContent = theme === 'dark' ? 'Светлая тема' : 'Темная тема';
            setTimeout(() => window.moveSlider(document.querySelector('.day-tab.active')), 100);
        }
        themeBtn.addEventListener('click', () => setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
        setTheme(localStorage.getItem('apple-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

        const dayMap = {1: 'mon', 2: 'tue', 3: 'wed', 4: 'thu', 5: 'fri', 6: 'sat-sun', 0: 'sat-sun'};
        const currentDayId = dayMap[new Date().getDay()];
        const startTab = document.querySelector(`.day-tab[data-day="${currentDayId}"]`) || document.querySelectorAll('.day-tab')[0];
        if (startTab) window.switchDay(startTab);

        updateProgressBar();

        document.getElementById('reset-btn').addEventListener('click', () => {
            if (confirm('Сбросить изменения к базовому плану?')) {
                userPlan = JSON.parse(JSON.stringify(DEFAULT_PLAN)); savePlanData(); renderTabs(); renderCards(); updateProgressBar();
                const freshTab = document.querySelector(`.day-tab[data-day="${currentDayId}"]`) || document.querySelectorAll('.day-tab')[0];
                if (freshTab) window.switchDay(freshTab);
            }
        });
    });