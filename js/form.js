const confirmation_label1 = document.getElementById("confirmation-label-1");
const confirmation_label2 = document.getElementById("confirmation-label-2");
const formulario = document.getElementById("confirmation-form");
const botonEnviar = document.getElementById("form-button");


function confirmed() {
    formulario.remove();
    confirmation_label2.remove();
    confirmation_label1.innerHTML = "";
    confirmation_label1.innerText = "¡Gracias por confirmar tu asistencia!"
}

// Se le agrega un evento al formulario
formulario.addEventListener("submit", function(e) {
  e.preventDefault();

  // Evita respuestas duplicadas por doble clic mientras se envía
  if (botonEnviar.disabled) return;
  botonEnviar.disabled = true;
  botonEnviar.innerText = "ENVIANDO...";

  const data = {
    apellidos:this.apellidos.value,
    nombre:this.nombre.value,
    alergias:this.alergias.value,
    mensaje:this.mensaje.value,
  };

  // fetch("https://script.google.com/macros/s/AKfycbw4_RQs_sc6LuCIE4Vj9M_xy0DVAd2S3H2MdL3ZNT4K2no-khIInFvXpK-9Lr-6Ycg/exec", {
  //   method: "POST",
  //   body: JSON.stringify(data)
  // })
  // .then(res => {
  //   if (!res.ok) {
  //     throw new Error("Respuesta no exitosa del servidor");
  //   } else {
  //       alert("Respuesta enviada");
  //       confirmed();
  //   }
  // })
  // .catch(error => {
  //   botonEnviar.disabled = false;
  //   botonEnviar.innerText = "ENVIAR RESPUESTA";
  //   alert("Error al enviar");
  // })
});