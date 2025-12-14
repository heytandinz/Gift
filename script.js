// Fade animation
const faders = document.querySelectorAll('.fade');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

faders.forEach(el => observer.observe(el));

// Countdown
const weddingDate = new Date('Dec 18, 2025 00:00:00').getTime();
const countdown = document.getElementById('countdown');

setInterval(() => {
  const now = new Date().getTime();
  const gap = weddingDate - now;

  const days = Math.floor(gap / (1000 * 60 * 60 * 24));
  const hours = Math.floor((gap / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((gap / (1000 * 60)) % 60);

  countdown.innerHTML = `${days} days • ${hours} hrs • ${mins} mins`;
}, 1000);

// Music fade-in
const music = document.getElementById('bgMusic');
let musicStarted = false;

function toggleMusic() {
  music.paused ? music.play() : music.pause();
}

window.addEventListener('scroll', () => {
  if (!musicStarted) {
    music.volume = 0;
    music.play();
    musicStarted = true;

    let vol = 0;
    const fade = setInterval(() => {
      if (vol < 0.6) {
        vol += 0.02;
        music.volume = vol;
      } else clearInterval(fade);
    }, 200);
  }
});
