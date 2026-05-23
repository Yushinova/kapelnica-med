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

const openBtn = document.getElementById('appointment');
const popupOverlay = document.getElementById('popupOverlay');
const closeBtn = document.getElementById('closePopupBtn');

function openPopup(){
    popupOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    console.log('popup');
}

function closePopup(){
    popupOverlay.style.display = 'none';
    document.body.style.overflow = '';
}

popupOverlay.addEventListener('click', closePopup);
openBtn.addEventListener('click', openPopup);