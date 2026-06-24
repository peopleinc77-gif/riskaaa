// 1. PENGATURAN TANGGAL ULANG TAHUN
// Ganti formatnya: (Tahun, Bulan-1, Tanggal, Jam, Menit) -> Bulan dimulai dari 0 (Januari = 0, Desember = 11)
const birthdayTarget = new Date(2026, 5, 28, 0, 0, 0).getTime(); 

const countdownInterval = setInterval(function() {
    const now = new Date().getTime();
    const distance = birthdayTarget - now;

    // Hitung waktu d, h, m, s
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Tampilkan ke HTML
    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    // JIKA COUNTDOWN SELESAI (SUDAH HARI H)
    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        
        // Munculkan tombol untuk lanjut
        document.getElementById("btn-gift").classList.remove("hidden");
    }
}, 1000);

// Fungsi pindah halaman (section)
function nextSection(nextId) {
    // Sembunyikan semua section
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => sec.classList.remove('active'));

    // Tampilkan section yang dituju
    const nextSection = document.getElementById(nextId);
    nextSection.classList.add('active');
    window.scrollTo(0,0);
}
