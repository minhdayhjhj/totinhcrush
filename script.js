document.addEventListener('DOMContentLoaded', () => {
    // ============ CLOCK LOGIC ============
    const clockDisplay = document.getElementById('clock');
    const dateDisplay = document.getElementById('date');
    
    function updateClock() {
        const now = new Date();
        // Convert to Vietnam time (UTC+7)
        const vietnamTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Ho_Chi_Minh' }));
        
        const hours = String(vietnamTime.getHours()).padStart(2, '0');
        const minutes = String(vietnamTime.getMinutes()).padStart(2, '0');
        const seconds = String(vietnamTime.getSeconds()).padStart(2, '0');
        
        clockDisplay.textContent = `${hours}:${minutes}:${seconds}`;
        
        // Update date
        const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
        const dayName = days[vietnamTime.getDay()];
        const date = String(vietnamTime.getDate()).padStart(2, '0');
        const month = String(vietnamTime.getMonth() + 1).padStart(2, '0');
        const year = vietnamTime.getFullYear();
        
        dateDisplay.textContent = `${dayName}, ${date}/${month}/${year}`;
    }
    
    updateClock();
    setInterval(updateClock, 1000);
    
    // ============ MUSIC PLAYER LOGIC ============
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const musicInfo = document.getElementById('musicInfo');
    
    // YouTube video ID
    const youtubeVideoId = 'oWENAdVkHRk';
    
    // Try multiple audio extraction services
    const audioUrls = [
        `https://www.youtube.com/watch?v=${youtubeVideoId}`, // Direct (may not work due to CORS)
        `https://invidious.io/latest_version?id=${youtubeVideoId}`, // Invidious fallback
    ];
    
    // Set initial audio source - this will attempt to load from YouTube
    // If CORS blocks it, we'll show a message to user
    bgMusic.src = `https://www.youtube.com/watch?v=${youtubeVideoId}`;
    
    let isPlaying = false;
    
    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
            musicToggle.textContent = '🎵';
            musicInfo.textContent = 'Nhạc lãng mạn...';
            isPlaying = false;
        } else {
            bgMusic.play().catch(err => {
                console.log('Cannot autoplay music - trying alternative source');
                musicInfo.textContent = 'Mở YouTube 🔗';
                // Offer link to YouTube
                musicToggle.addEventListener('mouseenter', () => {
                    musicInfo.textContent = 'youtu.be/' + youtubeVideoId.substring(0, 8);
                });
            });
            musicToggle.classList.add('playing');
            musicToggle.textContent = '🎶';
            musicInfo.textContent = 'Đang phát... ♥';
            isPlaying = true;
        }
    });
    
    // Open YouTube on click if music fails
    musicToggle.addEventListener('dblclick', () => {
        window.open(`https://www.youtube.com/watch?v=${youtubeVideoId}`, '_blank');
    });
    
    bgMusic.addEventListener('play', () => {
        musicToggle.classList.add('playing');
        musicToggle.textContent = '🎶';
        musicInfo.textContent = 'Đang phát... ♥';
        isPlaying = true;
    });
    
    bgMusic.addEventListener('pause', () => {
        musicToggle.classList.remove('playing');
        musicToggle.textContent = '🎵';
        musicInfo.textContent = 'Nhạc lãng mạn...';
        isPlaying = false;
    });
    
    bgMusic.addEventListener('error', (e) => {
        console.error('Audio loading error:', e);
        musicInfo.textContent = 'Click để mở YouTube 🎵';
    });

    // ============ ENVELOPE LOGIC ============
    const envelope = document.getElementById('envelope');
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const resultMessage = document.getElementById('result-message');

    // Mở phong bì
    envelope.addEventListener('click', () => {
        if (!envelope.classList.contains('open')) {
            envelope.classList.add('open');
        }
    });

    // Xử lý khi nhấn "Đồng ý"
    yesBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Ngăn sự kiện click lan ra phong bì
        showMessage("<h2>Anh biết mà! Yêu em nhiều lắm! ❤️</h2><p>Từ giờ hãy để anh được chăm sóc cho em nhé.</p>");
    });

    // Xử lý khi nhấn "Không đồng ý"
    noBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showMessage("<h2>Không sao cả.</h2><p>Cảm ơn em vì đã là một phần thanh xuân của anh. Chúc em hạnh phúc bên người ấy!</p>");
    });


    function showMessage(message) {
        resultMessage.innerHTML = message;
        resultMessage.classList.remove('hidden');
        resultMessage.classList.add('show');
        envelope.style.display = 'none'; // Ẩn phong bì đi
    }
    // Particle effect on click
    document.body.addEventListener('click', (e) => {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        document.body.appendChild(particle);

        const size = Math.random() * 10 + 5; // Kích thước từ 5px đến 15px
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${e.clientX - size / 2}px`;
        particle.style.top = `${e.clientY - size / 2}px`;

        const x = (Math.random() - 0.5) * 200; // Di chuyển ngẫu nhiên theo X
        const y = (Math.random() - 0.5) * 200; // Di chuyển ngẫu nhiên theo Y

        particle.style.setProperty('--x', `${x}px`);
        particle.style.setProperty('--y', `${y}px`);

        particle.addEventListener('animationend', () => {
            particle.remove();
        });
    });
});