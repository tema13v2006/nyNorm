document.addEventListener('DOMContentLoaded', () => {
    // 1. Получаем параметр 'src' из адресной строки (то, что передала главная страница)
    const urlParams = new URLSearchParams(window.location.search);
    const videoSrc = urlParams.get('src');

    const videoElement = document.getElementById('mainVideo');

    // Если ссылка на видео есть — вставляем ее в плеер
    if (videoSrc) {
        videoElement.src = videoSrc;
    } else {
        alert('Видео не найдено!');
    }

    // 2. Кнопка «Назад»
    document.getElementById('backBtn').addEventListener('click', () => {
        window.history.back(); // Возвращает пользователя на предыдущую страницу
    });

    // 3. Кнопка «Скачать»
    document.getElementById('downloadBtn').addEventListener('click', () => {
        if (!videoSrc) return;
        const a = document.createElement('a');
        a.href = videoSrc;
        a.download = videoSrc.split('/').pop();
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });

    // 5. Кнопка «Поделиться»
    document.getElementById('shareBtn').addEventListener('click', () => {
        if (!videoSrc) return;
        if (navigator.share) {
            navigator.share({
                title: 'Посмотреть видео',
                url: window.location.href, // Делимся ссылкой именно на эту страницу с видео
            }).catch(() => {});
        } else {
            navigator.clipboard.writeText(window.location.href).then(() => {
                alert('Ссылка на страницу видео скопирована в буфер обмена!');
            });
        }
    });
});