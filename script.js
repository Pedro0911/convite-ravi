const modal = document.getElementById('modal');
const openModal = document.getElementById('openModal');
const closeModal = document.getElementById('closeModal');

const form = document.getElementById('formulario');
const message = document.getElementById('message');


// Abrir modal
openModal.addEventListener('click', () => {
  modal.classList.add('active');
});


// Fechar modal
closeModal.addEventListener('click', () => {
  modal.classList.remove('active');
});


// Fechar clicando fora
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('active');
  }
});


// Mensagem visual
form.addEventListener('submit', () => {

  message.innerHTML = 'Enviando confirmação 🎉';

  setTimeout(() => {
    modal.classList.remove('active');
  }, 1500);

});