document.addEventListener('DOMContentLoaded', function () {
  new Splide('#carousel-ultimas-noticias', {
    type: 'loop',
    perPage: 1,
    focus: 'center',
    padding: '10%',
    gap: '40px',
    arrows: false,
    pagination: true,
    autoplay: true,
    interval: 4000,
    pauseOnHover: true,
  }).mount();

  // Ocultar botones si ya hay sesión activa
  if (localStorage.getItem('usuario')) {
    document.querySelector('.crearcuenta').style.display = 'none';
    document.querySelector('.iniciosesion').style.display = 'none';
  }
});

// Abrir modal
document.querySelector('.crearcuenta').addEventListener('click', function () {
  abrirModal('modalCrearCuenta');
});

document.querySelector('.iniciosesion').addEventListener('click', function () {
  abrirModal('modalIniciarSesion');
});

function abrirModal(id) {
  const modal = document.getElementById(id);
  const contenido = modal.querySelector('.modal-contenido');

  modal.style.display = 'block';
  contenido.style.animation = 'none';
  contenido.offsetHeight;
  contenido.style.animation = 'deslizarDesdeArriba 0.4s ease-out';
}

// Cerrar modal
function cerrarModal(id) {
  const modal = document.getElementById(id);
  modal.style.display = 'none';

  if (id === 'modalCrearCuenta') {
    document.getElementById("formularioCrearCuenta").style.display = "block";
    document.getElementById("mensajeExito").style.display = "none";
    input_nombre.value = "";
    input_mail.value = "";
    input_invitado.value = "";
  }
}

window.onclick = function (event) {
  const modal1 = document.getElementById('modalCrearCuenta');
  const modal2 = document.getElementById('modalIniciarSesion');
  if (event.target === modal1) modal1.style.display = 'none';
  if (event.target === modal2) modal2.style.display = 'none';
};

// Formulario Crear Cuenta
var input_nombre = document.getElementById("nombre");
var input_mail = document.getElementById("mail");
var input_invitado = document.getElementById("invitado");
var input_submit = document.getElementById("submit");

input_submit.addEventListener("click", enviarFormulario);

function enviarFormulario(event) {
  event.preventDefault();

  const nombre = input_nombre.value.trim();
  const mail = input_mail.value.trim();
  const invitado = input_invitado.value.trim();

  if (nombre && mail && invitado) {
    localStorage.setItem('usuario', nombre); // ← Guardamos sesión
    document.getElementById("formularioCrearCuenta").style.display = "none";
    document.getElementById("mensajeExito").style.display = "block";
  } else {
    alert("Por favor, completá todos los campos.");
  }
}

// Confirmación luego de crear cuenta
document.querySelector('#mensajeExito .boton').addEventListener('click', function () {
  const nombreCreado = localStorage.getItem('usuario');
  cerrarModal('modalCrearCuenta');
  mostrarBienvenida(nombreCreado, 'crear');
});

// Iniciar sesión
const formularioInicioSesion = document.querySelector('#modalIniciarSesion form');
formularioInicioSesion.addEventListener('submit', function (event) {
  event.preventDefault();

  const nombreInput = formularioInicioSesion.querySelector('#nombre-login');
  const nombreUsuario = nombreInput.value.trim();

  if (nombreUsuario) {
    localStorage.setItem('usuario', nombreUsuario); // ← Guardamos sesión
    cerrarModal('modalIniciarSesion');
    mostrarBienvenida(nombreUsuario, 'login');
  } else {
    alert("Por favor, completá el nombre de usuario.");
  }
});

// Mostrar bienvenida
function mostrarBienvenida(nombre, tipo) {
  const seccion = document.getElementById('bienvenida');
  const spanNombre = document.getElementById('nombre-placeholder');
  const contenedor = document.querySelector('.contenedor-bienvenido');
  const imgCrear = document.getElementById('imagen-crear');
  const imgLogin = document.getElementById('imagen-login');

  spanNombre.textContent = localStorage.getItem('usuario') || nombre;
  seccion.style.display = 'block';

  document.querySelector('.crearcuenta').style.display = 'none';
  document.querySelector('.iniciosesion').style.display = 'none';

  if (tipo === 'crear') {
    imgCrear.style.display = 'inline-block';
    imgLogin.style.display = 'none';
  } else {
    imgLogin.style.display = 'inline-block';
    imgCrear.style.display = 'none';
  }

  contenedor.prepend(nuevaCard); // Asegurate de que 'nuevaCard' esté definida si la usás
}

// Enviar comentario
document.getElementById('btn-enviar-comentario').addEventListener('click', function () {
  const texto = document.getElementById('input-comentario').value.trim();
  const usuario = localStorage.getItem('usuario');

  if (!usuario) {
    alert("Tenés que iniciar sesión o crear una cuenta para comentar.");
    return;
  }

  if (texto) {
    const contenedor = document.querySelector('.espaciado');
    const nuevaCard = document.createElement('div');
    nuevaCard.classList.add('margenes', 'cardcomnota', 'espaciado-comentario', 'marginnota');
    nuevaCard.innerHTML = `
      <div>
        <img class="fotoperfilnota" src="data/imagenes/fotoperfil.png" alt="foto de perfil">
      </div>
      <div>
        <p class="nombrecom"><strong>${usuario}</strong></p>
        <img class="linearoja" src="data/imagenes/lineacomentario.png" alt="linea roja" width="800" height="5">
        <p>${texto}</p>
        <div class="footcoment">
          <img src="data/imagenes/like.png" alt="like" width="30" height="30">
          <img src="data/imagenes/dislike.png" alt="diislike" width="30" height="30">
          <p><strong>Responder</strong></p>
        </div>
      </div>
    `;
    contenedor.appendChild(nuevaCard);
    document.getElementById('input-comentario').value = '';
  }
});

// Cerrar sesión (opcional)
function cerrarSesion() {
  localStorage.removeItem('usuario');
  location.reload(); // Refrescar para mostrar botones de login otra vez
}
