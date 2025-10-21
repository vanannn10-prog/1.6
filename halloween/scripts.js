const bgMusic = document.getElementById('bg-music');
const toggleBtn = document.getElementById('toggle-sound');

<button id="toggle-music">🔊 Tắt nhạc</button>

<script>
  const music = document.getElementById('bg-music');
  const btn = document.getElementById('toggle-music');
  btn.addEventListener('click', () => {
    if (music.paused) {
      music.play();
      btn.textContent = '🔊 Tắt nhạc';
    } else {
      music.pause();
      btn.textContent = '🔇 Mở nhạc';
    }
  });
</script>
