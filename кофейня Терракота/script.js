/* =====================================================================
   КОФЕЙНЯ «ТЕРРАКОТА» — ОСНОВНОЙ СКРИПТ
   ===================================================================== */

document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    /* ------------------------------------------------------------------
       1. БУРГЕР-МЕНЮ
       ------------------------------------------------------------------ */
    var burgerBtn = document.getElementById('burgerBtn');
    var mobileMenu = document.getElementById('mobileMenu');
    var burgerIcon = document.getElementById('burgerIcon');
    var mobileLinks = document.querySelectorAll('.mobile-link');

    var iconOpen = '<path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/>';
    var iconClose = '<path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18"/>';

    function openMenu() {
        mobileMenu.style.maxHeight = 'none';
        var h = mobileMenu.scrollHeight;
        mobileMenu.style.maxHeight = '0px';
        void mobileMenu.offsetHeight;
        mobileMenu.style.maxHeight = h + 'px';
        mobileMenu.style.opacity = '1';
        burgerBtn.setAttribute('aria-expanded', 'true');
        burgerBtn.setAttribute('aria-label', 'Закрыть меню');
        burgerIcon.innerHTML = iconClose;
    }

    function closeMenu() {
        mobileMenu.style.maxHeight = '0px';
        mobileMenu.style.opacity = '0';
        burgerBtn.setAttribute('aria-expanded', 'false');
        burgerBtn.setAttribute('aria-label', 'Открыть меню');
        burgerIcon.innerHTML = iconOpen;
    }

    if (burgerBtn && mobileMenu) {
        burgerBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            var isOpen = burgerBtn.getAttribute('aria-expanded') === 'true';
            isOpen ? closeMenu() : openMenu();
        });
    }

    mobileLinks.forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth >= 768) closeMenu();
    });

    /* ------------------------------------------------------------------
       2. ТАБЫ МЕНЮ
       ------------------------------------------------------------------ */
    var tabButtons = document.querySelectorAll('.tab-btn');
    var tabPanels = document.querySelectorAll('.tab-panel');

    function activateTab(name) {
        tabButtons.forEach(function (btn) {
            var active = btn.dataset.tab === name;
            btn.classList.toggle('bg-caramel', active);
            btn.classList.toggle('text-cream', active);
            btn.classList.toggle('shadow-sm', active);
            btn.classList.toggle('text-choco/70', !active);
            btn.classList.toggle('hover:text-choco', !active);
        });
        tabPanels.forEach(function (p) {
            p.classList.toggle('hidden', p.dataset.panel !== name);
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
    var bookingForm = document.getElementById('bookingForm');
    var toast = document.getElementById('toast');
    var toastText = document.getElementById('toastText');
    var toastTimer = null;

    function showToast(msg) {
        if (!toast || !toastText) return;
        toastText.textContent = msg;
        toast.classList.remove('hidden');
        toast.firstElementChild.classList.remove('toast-show');
        void toast.firstElementChild.offsetWidth;
        toast.firstElementChild.classList.add('toast-show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.add('hidden');
        }, 4000);
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var name = document.getElementById('name').value.trim();
            var phone = document.getElementById('phone').value.trim();
            var date = document.getElementById('date').value;
            var time = document.getElementById('time').value;

            if (!name || !phone || !date || !time) {
                showToast('Пожалуйста, заполните все поля');
                return;
            }

            showToast('Спасибо! Столик забронирован');
            bookingForm.reset();
        });
    }

    /* ------------------------------------------------------------------
       4. ТЕКУЩИЙ ГОД
       ------------------------------------------------------------------ */
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

});