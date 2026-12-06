const fechaObjetivo = new Date("2026-12-06T16:00:00-06:00").getTime();

function actualizarTimer() {
  const ahora = new Date().getTime();
  // Al llegar la fecha el contador se queda en 0 en lugar de quedar vacío
  const diferencia = Math.max(fechaObjetivo - ahora, 0);

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

  document.getElementById("dias").textContent = `${dias}`;
  document.getElementById("horas").textContent = `${horas}`;
  document.getElementById("minutos").textContent = `${minutos}`;
  document.getElementById("segundos").textContent = `${segundos}`;

  if (diferencia === 0) {
    clearInterval(intervalo);
  }
}

const intervalo = setInterval(actualizarTimer, 1000);
// Se ejecuta de inmediato para no mostrar el contador vacío durante el primer segundo
actualizarTimer();
