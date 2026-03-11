// Ждем полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {

    // =========================================
    // ФУНКЦИОНАЛ 1: Переключение светлой/темной темы
    // =========================================
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = themeToggleBtn.querySelector('.theme-toggle__icon');
    const body = document.body;

    // Проверяем сохраненную тему в localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeIcon.textContent = '☀️'; // Солнце для темной темы (переключить на светлую)
    } else {
        // По умолчанию светлая
        themeIcon.textContent = '🌙'; // Луна для светлой темы (переключить на темную)
    }

    // Обработчик клика по кнопке темы
    themeToggleBtn.addEventListener('click', function() {
        // Переключаем класс
        body.classList.toggle('dark-theme');

        // Меняем иконку и сохраняем выбор
        if (body.classList.contains('dark-theme')) {
            themeIcon.textContent = '☀️'; // сейчас темная, иконка предлагает светлую
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.textContent = '🌙'; // сейчас светлая, иконка предлагает темную
            localStorage.setItem('theme', 'light');
        }
    });

    // =========================================
    // ФУНКЦИОНАЛ 2: Автоматическое обновление года в копирайте
    // =========================================
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = currentYear;
    }

    // =========================================
    // INFO: Дополнительный функционал для демонстрации (можно удалить)
    // Например, консоль-приветствие
    // =========================================
    console.log('Портфолио загружено. Тема и год обновлены.');

});