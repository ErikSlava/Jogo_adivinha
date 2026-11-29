const musica = document.getElementById('musica-fundo');
const botaoMusica = document.getElementById('botao-musica');
function toggleMusica() {
  if (musica.paused) {
    musica.play();
    botaoMusica.textContent = 'ON';
  } else {
    musica.pause();
    botaoMusica.textContent = 'OFF';
  }
}
