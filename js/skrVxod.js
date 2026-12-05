document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openAuthModalBtn');
    const modal = document.getElementById('authModal');
    const closeBtn = document.querySelector('.close-auth-modal');

    const loginOptionBtn = document.getElementById('loginOptionBtn');
    const registerOptionBtn = document.getElementById('registerOptionBtn');

    // 1. Открыть окно при клике на главную кнопку
    openBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
    });

    // 2. Закрыть окно по крестику
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // 3. Закрыть окно при клике на черный фон вокруг него
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // 4. Действие при нажатии на кнопку "Вход" внутри окна
    loginOptionBtn.addEventListener('click', () => {
        alert('Здесь будет открытие формы входа!');
        // Сюда можно добавить переход на страницу входа, например:
        // window.location.href = 'login.html';
        modal.style.display = 'none';
    });

    // 5. Действие при нажатии на кнопку "Регистрация" внутри окна
    registerOptionBtn.addEventListener('click', () => {
        alert('Здесь будет открытие формы регистрации!');
        // Сюда можно добавить переход на страницу регистрации, например:
        // window.location.href = 'register.html';
        modal.style.display = 'none';
    });
});