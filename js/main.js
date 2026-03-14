document.addEventListener('DOMContentLoaded', () => {
    // 0. Initialize AOS early for opening screen
    AOS.init({
        duration: 1000,
        once: true,
    });

    // 1. Handle Dynamic Guest Name from URL (?to=Name)
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('to');
    if (guestName) {
        document.getElementById('guest-name').innerText = guestName;
    }

    // 2. Button Open Invitation
    const btnOpen = document.getElementById('btn-open');
    const openingScreen = document.getElementById('opening-screen');
    const mainContent = document.getElementById('main-content');
    const body = document.getElementById('body');
    const bgMusic = document.getElementById('bg-music');
    const btnMusic = document.getElementById('btn-music');

    btnOpen.addEventListener('click', () => {
        // Play Music
        bgMusic.play();
        
        // Hide Opening Screen
        openingScreen.classList.add('-translate-y-full');
        
        // Wait for animation to finish then hide it
        setTimeout(() => {
            openingScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            body.classList.remove('overflow-hidden');
            
            // Initialize AOS
            AOS.init({
                duration: 1000,
                once: true,
            });
        }, 1000);
    });

    // 3. Countdown Logic
    const targetDate = new Date('June 15, 2024 09:00:00').getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (document.getElementById('days')) {
            document.getElementById('days').innerText = days < 0 ? '0' : days.toString().padStart(2, '0');
            document.getElementById('hours').innerText = hours < 0 ? '0' : hours.toString().padStart(2, '0');
            document.getElementById('minutes').innerText = minutes < 0 ? '0' : minutes.toString().padStart(2, '0');
            document.getElementById('seconds').innerText = seconds < 0 ? '0' : seconds.toString().padStart(2, '0');
        }
    };

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // 4. RSVP Form Handling
    const rsvpForm = document.getElementById('rsvp-form');
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(rsvpForm);
            const data = Object.fromEntries(formData);
            
            // Simulating API call
            alert(`Terima kasih ${data.name}! Konfirmasi kehadiran Anda telah kami terima.`);
            rsvpForm.reset();
        });
    }

    // 5. Clipboard Copy Logic
    const btnCopy = document.querySelector('#gift button');
    if (btnCopy) {
        btnCopy.addEventListener('click', () => {
            const accNumber = "1234567890";
            navigator.clipboard.writeText(accNumber).then(() => {
                const originalText = btnCopy.innerHTML;
                btnCopy.innerHTML = "Berhasil Disalin!";
                btnCopy.classList.replace('bg-maroon', 'bg-green-600');
                
                setTimeout(() => {
                    btnCopy.innerHTML = originalText;
                    btnCopy.classList.replace('bg-green-600', 'bg-maroon');
                }, 2000);
            });
        });
    }

    // 6. Music Controller Logic
    let isPlaying = true;
    btnMusic.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            btnMusic.classList.remove('animate-spin-slow');
        } else {
            bgMusic.play();
            btnMusic.classList.add('animate-spin-slow');
        }
        isPlaying = !isPlaying;
    });

    // 7. Initialize Swiper for Gallery
    const swiper = new Swiper('.gallery-slider', {
        effect: 'cards',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
    });

    // 8. Falling Petals Effect
    const createPetal = () => {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Random horizontal position, duration, and size
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.animationDuration = Math.random() * 3 + 4 + 's'; // 4s to 7s
        
        const size = Math.random() * 15 + 10; // 10px to 25px
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';
        
        document.body.appendChild(petal);
        
        // Remove after animation completes
        setTimeout(() => {
            petal.remove();
        }, 7000);
    };

    // Start generating petals after open
    let petalInterval;
    btnOpen.addEventListener('click', () => {
        setTimeout(() => {
            petalInterval = setInterval(createPetal, 400); // 1 petal every 400ms
        }, 1000); // Wait for the opening screen to transition up
    });
});
