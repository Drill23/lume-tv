(() => {
  const photo = document.querySelector('#campaign-photo');
  const choices = document.querySelectorAll('[data-screen]');
  const descriptions = {
    TV: 'Lume TV Player na TV com a tela inicial do Fire TV Stick e Duna em destaque',
    Windows: 'Lume TV Player para Windows em um notebook, com Duna em destaque',
    iPhone: 'Lume TV Player no iPhone com Duna em destaque e o Top 10 da semana',
    Android: 'Lume TV Player no Android com Duna em destaque e o Top 10 da semana'
  };
  for (const button of choices) button.addEventListener('click', () => {
    const name = button.dataset.screen;
    const url = 'assets/aurora/' + name + '.webp?v=4.1.0-2';
    photo.src = url;
    photo.alt = descriptions[name];
    photo.parentElement.classList.toggle('portrait', name === 'Android' || name === 'iPhone');
    photo.parentElement.style.setProperty('--still', 'url("' + photo.src + '")');
    choices.forEach(b => b.setAttribute('aria-pressed', String(button === b)));
  });
})();
