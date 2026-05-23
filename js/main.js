// Находим все кнопки меню
const menuBtns = document.querySelectorAll('.menu-btn');

// Добавляем обработчик на каждую кнопку
menuBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Убираем класс active у всех кнопок
        menuBtns.forEach(b => b.classList.remove('active'));
        // Добавляем класс active на кликнутую кнопку
        this.classList.add('active');
    });
});
document.querySelectorAll('.menu-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.menu-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});