document.addEventListener('DOMContentLoaded', () => {
    const HomeButton = document.getElementById('openHomeBtn');
    HomeButton.addEventListener('click', () => {
        // Переход на другую страницу
        window.location.href = 'index.html'; 
    });
    const VideoButton = document.getElementById('openVideoBtn');
    VideoButton.addEventListener('click', () => {
        // Переход на другую страницу
        window.location.href = 'html/video.html'; 
    });
    const GifButton = document.getElementById('openGifBtn');
    GifButton.addEventListener('click', () => {
        // Переход на другую страницу
        window.location.href = 'html/gif.html'; 
    });
    const ImagButton = document.getElementById('openImagBtn');
    ImagButton.addEventListener('click', () => {
        // Переход на другую страницу
        window.location.href = 'html/Imag.html'; 
    });
});