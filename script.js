const sidebar = document.querySelector('.sidebar');
const mainContent = document.querySelector('.main-content');
const toggleButton = document.createElement('button'); // Botão para abrir/fechar (opcional)

toggleButton.textContent = '☰'; // Ícone do botão
toggleButton.style.position = 'absolute';
toggleButton.style.left = '0';
toggleButton.style.top = '0';
toggleButton.style.padding = '10px';
toggleButton.style.cursor = 'pointer';

sidebar.parentNode.insertBefore(toggleButton, sidebar);

toggleButton.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  mainContent.classList.toggle('open'); // Adicionar classe ao main-content para responsividade
  // Opcional: Adicionar efeito de slide no main-content (usar CSS)
  mainContent.style.transition = 'margin-left 0.3s ease';
  if (sidebar.classList.contains('open')) {
    mainContent.style.marginLeft = '240px'; //Largura da sidebar
  } else {
    mainContent.style.marginLeft = '0';
  }
});

// Opção: Adicionar classe CSS para sidebar aberta
// A classe CSS deve ter a propriedade width definida.


