const button = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");

button.addEventListener("click", () => {
  mensaje.textContent = "JavaScript funcionando correctamente.";
});
