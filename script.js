// Preguntas del quiz
const preguntas = [
  {
    texto: "¿Cuál es la función principal de un recurso didáctico?",
    opciones: ["Transmitir información", "Facilitar el aprendizaje", "Sustituir al docente", "Decorar la clase"],
    correcta: 1
  }
];

let preguntaActual = 0;

function mostrarPregunta() {
  const p = preguntas[preguntaActual];
  document.getElementById("pregunta").innerText = p.texto;
  const opcionesDiv = document.getElementById("opciones");
  opcionesDiv.innerHTML = "";
  p.opciones.forEach((opcion, i) => {
    const btn = document.createElement("button");
    btn.innerText = opcion;
    btn.onclick = () => respuesta(i);
    opcionesDiv.appendChild(btn);
  });
}

function respuesta(i) {
  const p = preguntas[preguntaActual];
  if (i === p.correcta) {
    document.getElementById("resultado").innerText = "✅ Correcto: " + p.opciones[i];
  } else {
    document.getElementById("resultado").innerText = "❌ Incorrecto, intenta de nuevo";
  }
}

function explicar(recurso) {
  let texto = "";
  switch(recurso) {
    case "Pizarra": texto = "La pizarra fue uno de los primeros recursos didácticos universales."; break;
    case "Retroproyector": texto = "Permitió mostrar imágenes y esquemas en gran formato."; break;
    case "Computadora": texto = "Introdujo la era digital en la educación."; break;
    case "Internet": texto = "Conectó a estudiantes y docentes con información global."; break;
    case "Realidad Aumentada": texto = "Integra experiencias inmersivas en el aprendizaje."; break;
  }
  document.getElementById("explicacion").innerText = texto;
}

mostrarPregunta();
