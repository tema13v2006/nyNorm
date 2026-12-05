document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('gifModal');
    const modalImg = document.getElementById('modalImg');
    const closeBtn = document.querySelector('.close-modal');
    const gifLinks = document.querySelectorAll('.media-card a'); // ссылки на гифки
    const videoLinks = document.querySelectorAll('.media-card-video a');

    const downloadBtn = document.getElementById('downloadBtn');
    const expandBtn = document.getElementById('expandBtn');
    const shareBtn = document.getElementById('shareBtn');
    const header = document.querySelector('.header');
    
    let currentGifSrc = '';

    // Открытие модалки при клике на гифку в сетке
    gifLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Отменяем стандартный переход по ссылке
            currentGifSrc = link.href;
            modalImg.src = currentGifSrc;
            modal.style.display = 'flex';
        });
    });

    // Функция закрытия модалки
    function closeModal() {
        modal.style.display = 'none';
        modalImg.src = '';
    }

    closeBtn.addEventListener('click', closeModal);

    // Закрытие по клику вне картинки (на темный фон)
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Функция кнопки: СКАЧАТЬ
    downloadBtn.addEventListener('click', () => {
        const a = document.createElement('a');
        a.href = currentGifSrc;
        a.download = currentGifSrc.split('/').pop(); // Достаем имя файла из ссылки
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });

    // Функция кнопки: РАСШИРИТЬ (на весь экран браузера)
    expandBtn.addEventListener('click', () => {
        if (modalImg.requestFullscreen) {
            modalImg.requestFullscreen();
        } else if (modalImg.webkitRequestFullscreen) {
            modalImg.webkitRequestFullscreen();
        }
    });

    // Функция кнопки: ПОДЕЛИТЬСЯ
    shareBtn.addEventListener('click', () => {
        // Если браузер поддерживает системное меню «Поделиться» (мобилки / современные ПК)
        if (navigator.share) {
            navigator.share({
                title: 'Посмотреть гифку',
                url: currentGifSrc,
            }).catch(() => {});
        } else {
            // Иначе копируем ссылку в буфер обмена
            navigator.clipboard.writeText(currentGifSrc).then(() => {
                alert('Ссылка на гифку скопирована в буфер обмена!');
            });
        }
    });

    videoLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Отменяем стандартный переход
            const videoSrc = link.href; // Получаем ссылку на видео

            /* 
              Перенаправляем пользователя на отдельную страницу (например, player.html) 
              и передаем ссылку на видео через параметры строки (?src=адрес_видео)
            */
            window.location.href = `html/player.html?src=${encodeURIComponent(videoSrc)}`;
        });
    });

});