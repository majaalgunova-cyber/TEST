/* =====================================================================
   КОФЕЙНЯ «ТЕРРАКОТА» — ОСНОВНОЙ СКРИПТ
   ===================================================================== */

(function () {
    'use strict';

    /* ------------------------------------------------------------------
       1. БУРГЕР-МЕНЮ
       ------------------------------------------------------------------ */
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const burgerIcon = document.getElementById('burgerIcon');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const iconOpen = '<path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/>';
    const iconClose = '<path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18"/>';

    function openMenu() {
        mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
        mobileMenu.classList.remove('opacity-0');
        mobileMenu.classList.add('opacity-100');
        burgerBtn.setAttribute('aria-expanded', 'true');
        burgerBtn.setAttribute('aria-label', 'Закрыть меню');
        burgerIcon.innerHTML = iconClose;
    }

    function closeMenu() {
        mobileMenu.style.maxHeight = '0px';
        mobileMenu.classList.remove('opacity-100');
        mobileMenu.classList.add('opacity-0');
        burgerBtn.setAttribute('aria-expanded', 'false');
        burgerBtn.setAttribute('aria-label', 'Открыть меню');
        burgerIcon.innerHTML = iconOpen;
    }

    burgerBtn.addEventListener('click', function () {
        const isOpen = burgerBtn.getAttribute('aria-expanded') === 'true';
        isOpen ? closeMenu() : openMenu();
    });

    // Закрываем меню после клика по ссылке
    mobileLinks.forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    // Закрываем меню при клике вне его (по желанию, но удобно)
    document.addEventListener('click', function (e) {
        const isClickInsideHeader = e.target.closest('header');
        if (!isClickInsideHeader) closeMenu();
    });

    // При ресайзе на десктоп сбрасываем состояние
    window.addEventListener('resize', function () {
        if (window.innerWidth >= 768) closeMenu();
    });

    /* ------------------------------------------------------------------
       2. ТАБЫ МЕНЮ
       ------------------------------------------------------------------ */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    function activateTab(tabName) {
        // Кнопки
        tabButtons.forEach(function (btn) {
            const isActive = btn.dataset.tab === tabName;
            btn.classList.toggle('bg-caramel', isActive);
            btn.classList.toggle('text-cream', isActive);
            btn.classList.toggle('shadow-sm', isActive);
            btn.classList.toggle('text-choco/70', !isActive);
            btn.classList.toggle('hover:text-choco', !isActive);
        });

        // Панели
        tabPanels.forEach(function (panel) {
            panel.classList.toggle('hidden', panel.dataset.panel !== tabName);
        });
    }

    tabButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            activateTab(btn.dataset.tab);
        });
    });

    /* ------------------------------------------------------------------
       3. ФОРМА БРОНИРОВАНИЯ + TOAST
       ------------------------------------------------------------------ */
    const bookingForm = document.getElementById('bookingForm');
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');
    let toastTimer = null;

    function showToast(message) {
        toastText.textContent = message;
        toast.classList.remove('hidden');

        // Перезапускаем анимацию
        toast.firstElementChild.classList.remove('toast-show');
        void toast.firstElementChild.offsetWidth; // reflow для перезапуска анимации
        toast.firstElementChild.classList.add('toast-show');

        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.add('hidden');
        }, 4000);
    }

    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault(); // без перезагрузки страницы

        // Простая валидация
        const name = bookingForm.querySelector('#name').value.trim();
        const phone = bookingForm.querySelector('#phone').value.trim();
        const date = bookingForm.querySelector('#date').value;
        const time = bookingForm.querySelector('#time').value;

        if (!name || !phone || !date || !time) {
            showToast('Пожалуйста, заполните все поля');
            return;
        }

        // Показываем уведомление об успехе
        showToast('Спасибо! Столик забронирован');

        // Очищаем форму
        bookingForm.reset();
    });

    /* ------------------------------------------------------------------
       4. ТЕКУЩИЙ ГОД В ПОДВАЛЕ
       ------------------------------------------------------------------ */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

})();