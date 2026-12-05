document.addEventListener('DOMContentLoaded', () => {
    const videoLinks = document.querySelectorAll('.media-card-video a');

    videoLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Отменяем стандартный переход
            const videoSrc = link.href; // Получаем ссылку на видео

            /* 
              Перенаправляем пользователя на отдельную страницу (например, player.html) 
              и передаем ссылку на видео через параметры строки (?src=адрес_видео)
            */
            window.location.href = `../html/player.html?src=${encodeURIComponent(videoSrc)}`;
        });
    });


    const myButton = document.getElementById('openHomeBtn');

    // Вешаем обработчик клика
    myButton.addEventListener('click', () => {
        // Переход на другую страницу
        window.location.href = '../index.html'; 
    });
});