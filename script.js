const openLetterBtn = document.getElementById('openLetterButton');
const surpriseMessage = document.getElementById('surpriseMessage');

openLetterBtn.addEventListener('click', () => {
    openLetterBtn.style.display = 'none'; // Скрываем кнопку
    surpriseMessage.classList.remove('hidden'); // Показываем сообщение
    // Создаем сердечки, чтобы они "падали"
    createHearts();
});

function createHearts() {
    for (let i = 0; i < 20; i++) { // Создаем 20 сердечек
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + 'vw'; // Случайная позиция по горизонтали
        heart.style.animationDuration = Math.random() * 2 + 3 + 's'; // Случайная скорость падения (от 3 до 5 секунд)
        heart.style.animationDelay = Math.random() * 5 + 's'; // Случайная задержка
        document.body.appendChild(heart);
    }
}

// Запускаем сердечки сразу, чтобы они падали на фоне
createHearts();