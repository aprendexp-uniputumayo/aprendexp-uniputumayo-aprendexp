// Validación del formulario de login de AprendeXP.
// Por ahora solo revisa los datos en el navegador; conectarlo al servidor es una tarea futura.

// 1. Buscamos en la página los elementos que vamos a usar (por su id)
const formulario = document.getElementById('formLogin')
const campoCorreo = document.getElementById('correo')
const campoPassword = document.getElementById('password')
const mensaje = document.getElementById('mensaje')

// 2. Muestra un texto debajo del botón. tipo es 'error' o 'exito' (Daniel les da color en el CSS)
function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto
  mensaje.className = 'mensaje ' + tipo
}

// 3. Cuando alguien presiona "Ingresar", revisamos los datos
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault() // evita que la página se recargue

  const correo = campoCorreo.value.trim() // trim quita los espacios de los lados
  const password = campoPassword.value

  if (correo === '' || password === '') {
    mostrarMensaje('Escribe tu correo y tu contraseña.', 'error')
    return
  }

  if (!correo.includes('@') || !correo.includes('.')) {
    mostrarMensaje('Ese correo no parece válido. Revisa que tenga @ y un punto.', 'error')
    return
  }

  if (password.length < 8) {
    mostrarMensaje('La contraseña debe tener al menos 8 caracteres.', 'error')
    return
  }

  // Si llegamos aquí, todo está bien. Cuando exista el servidor, aquí se enviarán los datos.
  mostrarMensaje('¡Datos correctos! Muy pronto te llevaremos a tu panel.', 'exito')
})