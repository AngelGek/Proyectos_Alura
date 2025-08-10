// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Variables
let amigos = []; //Creamos un array
let amigoInput = document.getElementById('amigo');
let listaAmigosHTML = document.getElementById('listaAmigos');
let resultadoHTML = document.getElementById('resultado');

// Funciones del juego
function agregarAmigo() {
  let nombreAmigo = amigoInput.value.trim();

  // Validamos espacio vacío y muestramos una alerta
  if (nombreAmigo === '') {
    alert('Por favor, ingresa un nombre para añadir a la lista.');
    return; // Detiene la función
  }

  // Validamos espacio vacío y lo añadimos a la lista
  amigos.push(nombreAmigo);
  actualizarListaAmigos();
  amigoInput.value = '';
}

function actualizarListaAmigos() {
  listaAmigosHTML.innerHTML = '';
  
  amigos.forEach(amigo => {
    let li = document.createElement('li');
    li.textContent = amigo;
    listaAmigosHTML.appendChild(li);
  });
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert('Necesitas agregar al menos un nombre para realizar el sorteo.');
    return;
  }
  
  // Limpia el sorteo anterior
  resultadoHTML.innerHTML = '';
  
  // Sorteamos el amigo secreto
  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
  let nombreGanador = amigos[indiceAleatorio];

  let li = document.createElement('li');
  li.innerHTML = `¡El amigo sorteado sorteado es: <strong>${nombreGanador}</strong>!`;
  resultadoHTML.appendChild(li);

  // Ocultar la lista despues del sorteo
  listaAmigosHTML.style.display = 'none';
}