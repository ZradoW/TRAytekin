document.addEventListener('DOMContentLoaded', () => {
    // 1. Element Tanımlamaları
    const splashScreen = document.getElementById('splash-screen');
    const backgroundAudio = new Audio('arka_plan_muzik.mp3'); 
    backgroundAudio.loop = true;
    const backgroundVideo = document.getElementById('background-video');
    // KRİTİK DÜZELTME: Profil videosunu doğru yakala
    const profileVideoElement = document.querySelector('.main-video-avatar video'); 
    const musicButton = document.getElementById('music-toggle');
    
    // Sekme başlıkları dizisi
    const titles = ["🚀 M.Aytekin", "⚡ Dijital Profil", " TRAytekin"];
    let titleIndex = 0;
    
    // -----------------------------------------------------------------
    // GİRİŞ EKRANI (SPLASH SCREEN) VE BAŞLATMA MANTIĞI
    // -----------------------------------------------------------------
    function handleStart() {
        // 1. Splash Screen'i Kaldır
        splashScreen.classList.add('hidden-splash');
        
        // 2. VİDEOLARI BAŞLAT (Kullanıcı etkileşimi ile Garanti Oynatma)
        if (backgroundVideo) {
             backgroundVideo.play().catch(error => console.error("Arka plan video başlatılamadı:", error));
        }
        // KRİTİK: Profil videosunu burada başlatıyoruz
        if (profileVideoElement) {
             profileVideoElement.play().catch(error => console.error("Profil video başlatılamadı:", error));
        }
        
        // 3. Müzik Butonunun İlk Durumunu Ayarla
        musicButton.textContent = '🔇 Müzik: Kapalı';

        // 4. Sekme Animasyonunu Başlat
        setInterval(() => {
            document.title = titles[titleIndex];
            titleIndex = (titleIndex + 1) % titles.length;
        }, 1500); 

        // 5. Olay dinleyicisini kaldır (optimizasyon)
        splashScreen.removeEventListener('click', handleStart);
    }

    splashScreen.addEventListener('click', handleStart);
    
    // -----------------------------------------------------------------
    // MÜZİK BUTONU MANTIĞI
    // -----------------------------------------------------------------

    musicButton.addEventListener('click', () => {
        if (backgroundAudio.paused) {
            backgroundAudio.play().catch(error => {
                console.error("Müzik çalma hatası:", error);
            });
            musicButton.textContent = '🔊 Müzik: Açık';
            musicButton.classList.add('playing');
        } else {
            backgroundAudio.pause();
            musicButton.textContent = '🔇 Müzik: Kapalı';
            musicButton.classList.remove('playing');
        }
    });
});