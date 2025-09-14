// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Array que almacena los nombres de amigos
let amigos = [];
let nombreElegido = '';
let intentos = 0;
let juegoActivo = false;

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    
    if (nombre === '') {
        alert('Por favor, ingresa un nombre válido.');
        return;
    }
    
    // Verificar si el nombre ya existe
    if (amigos.includes(nombre)) {
        alert('Este nombre ya está en la lista.');
        return;
    }
    
    // Agrega el nombre al array
    amigos.push(nombre);
    
    // Limpia el input
    input.value = '';
    
    // Actualiza la lista mostrada en pantalla
    actualizarLista();
}

// Función para actualizar la lista visual de amigos
function actualizarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    amigos.forEach(nombre => {
        const li = document.createElement('li');
        li.textContent = nombre;
        lista.appendChild(li);
    });
}

// Función para sortear un amigo
function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    
    if (amigos.length === 0) {
        resultado.innerHTML = '<li>Primero debes agregar algunos amigos a la lista.</li>';
        return;
    }

    // Asegurarse que haya mínio 3 amigos para comenzar
    if (amigos.length < 3) {
        resultado.innerHTML = '<li style="color: #ff4444;">Necesitas agregar al menos 3 amigos para poder sortear.</li>';
        return;
    }
    
    // Se sortea un nombre al azar
    const indiceRandom = Math.floor(Math.random() * amigos.length);
    nombreElegido = amigos[indiceRandom];
    intentos = 0;
    juegoActivo = true;
    
    // Mostrar el nombre sorteado
    resultado.innerHTML = `<li>El amigo sorteado es: <strong>${nombreElegido}</strong></li>`;
    
    // Iniciar juego de adivinanza
    iniciarJuegoAdivinanza();
}

// Función para iniciar el juego de adivinanza
function iniciarJuegoAdivinanza() {
    const respuesta = prompt("Adivina el nombre elegido al azar:");
    
    if (respuesta === null) {
        // Retorna al inicio
        return;
    }
    
    intentos++;
    
    if (respuesta.trim() === nombreElegido) {
        alert(`¡Correcto! Has adivinado el nombre en ${intentos} intento(s).`);
        
        const continuar = confirm("¿Deseas continuar jugando?");
        if (continuar) {
            sortearAmigo();
        } else {
            juegoActivo = false;
        }
    } else {
        alert("Incorrecto. Intenta de nuevo.");
        iniciarJuegoAdivinanza();
    }
}

// Permitir agregar nombres con Enter
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('amigo').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            agregarAmigo();
        }
    });
});