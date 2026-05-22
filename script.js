// AUTO THEME FOLLOW SYSTEM

const systemTheme =
window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme(theme) {

    if(theme === 'dark') {
        document.body.classList.add('dark');
    } else {
        document.body.classList.remove('dark');
    }

}

applyTheme(systemTheme.matches ? 'dark' : 'light');

systemTheme.addEventListener('change', (e) => {

    applyTheme(e.matches ? 'dark' : 'light');

});

// TOGGLE THEME

const themeToggle =
document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {

    document.body.classList.toggle('dark');

});

// MOBILE MENU

const menuToggle =
document.getElementById('menuToggle');

const navMenu =
document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {

    navMenu.classList.toggle('active');

});

// NAVBAR SCROLL

window.addEventListener('scroll', () => {

    const navbar =
    document.getElementById('navbar');

    if(window.scrollY > 50) {

        navbar.classList.add('scrolled');

    } else {

        navbar.classList.remove('scrolled');

    }

});

// DIGITAL CLOCK

function updateClock() {

    const now = new Date();

    const hours =
    String(now.getHours()).padStart(2,'0');

    const minutes =
    String(now.getMinutes()).padStart(2,'0');

    const seconds =
    String(now.getSeconds()).padStart(2,'0');

    document.getElementById('clock').innerText =
    `${hours}:${minutes}:${seconds}`;

    const options = {

        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'

    };

    document.getElementById('date').innerText =
    now.toLocaleDateString('id-ID', options);

}

setInterval(updateClock, 1000);

updateClock();

// JADWAL SHOLAT

async function getPrayerTimes() {

    try {

        const response = await fetch(
        'https://api.aladhan.com/v1/timingsByCity?city=Boyolali&country=Indonesia&method=11'
        );

        const data = await response.json();

        const timings = data.data.timings;

        document.getElementById('subuh').innerText =
        timings.Fajr;

        document.getElementById('dzuhur').innerText =
        timings.Dhuhr;

        document.getElementById('ashar').innerText =
        timings.Asr;

        document.getElementById('maghrib').innerText =
        timings.Maghrib;

        document.getElementById('isya').innerText =
        timings.Isha;

    } catch(error) {

        console.log(
        'Gagal mengambil jadwal sholat'
        );

    }

}

getPrayerTimes();