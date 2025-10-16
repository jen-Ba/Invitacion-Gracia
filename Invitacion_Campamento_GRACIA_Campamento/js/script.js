function aceptarInvitacion() {
  const numero = "50497816984";
  const mensaje = "¡Acepto la invitación al campamento GRACIA como Capitán de Grupo! 🌿💪";
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

function noAceptarInvitacion() {
  const numero = "50497816984";
  const mensaje = "Gracias pero no puedo aceptar ser Capitán de equipo, la próxima será 🙏💚";
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

