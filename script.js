
// ==================================
// MENSAJES SECRETOS PARA YAHEL
// ==================================

// MENSAJES DE LAS FOTOGRAFÍAS

const mensajesFotos = [

    "Yahel genuinamente aun no puedo creer q un fondo fondo de caguama nos llevo tan lejos JAKAJAKAAKQJ",

    "Aún recuerdo cuando de la nada me llego una foto asi bien gore. Me cague de risa pero si me preocupe ok.",

    "Amot fue la peimera vez q nos vimos en rialaif, y alch pensé, mm ta chidito bellaka guapo mm jjeje",

    "Me mama neta esta foto q tomamos juntos, alch me hace sentir bonito y comfianza en ti aunque te tire kaka amor"

];

function mostrarMensajeFoto(numero) {

    const espacio = document.getElementById("mensajeFoto");

    espacio.textContent = mensajesFotos[numero];

}

// CAMBIA LOS MENSAJES ENTRE COMILLAS
const mensajes = [

    "Hay algo de ti que siempre consigue sacarme una sonrisa.",

    "Si encontraste esto, significa que eres curioso. Me gusta eso.",

    "Quería que tuvieras un lugar bonito al que regresar."

];

// NO NECESITAS MODIFICAR ESTA FUNCIÓN
function mostrarSecreto(numero) {

    const espacio = document.getElementById("mensajeSecreto");

    espacio.textContent = mensajes[numero];

}