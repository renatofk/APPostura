const videoElement = document.getElementById('webcam');
const alertaElement = document.getElementById('alerta');

let pose; 

pose = new Pose({
    locateFile: (file) => {
      return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
    }
  });

async function initCamera() {
  const stream = await navigator.mediaDevices.getUserMedia({ video: true });
  videoElement.srcObject = stream;
}

function calcularAngulo(p1, p2) {
  const rad = Math.atan2(p2.y - p1.y, p2.x - p1.x);
  return Math.abs(rad * 180 / Math.PI);
}

function analisarPostura(results) {
  if (!results.poseLandmarks) return;

  const ombroEsq = results.poseLandmarks[12]; 
  const ombroDir = results.poseLandmarks[11];
  const nariz = results.poseLandmarks[0];
  const orelhaEsq = results.poseLandmarks[8];
  const orelhaDir = results.poseLandmarks[7];

  // Diferença no eixo Y (altura)
  const difAlturaOmbros = ombroEsq.y - ombroDir.y;

  console.log(`Diferença de altura dos ombros: ${difAlturaOmbros}`);

  // Posição da cabeça (para detectar inclinação para frente)
  const alturaCabeca = nariz.y;

  console.log(`Altura da cabeça (nariz): ${alturaCabeca}`);

  // Diferença de altura entre as orelhas
  const difAlturaOrelhas = orelhaEsq.y - orelhaDir.y;
  console.log(`Orelha esquerda: ${orelhaEsq.y}`);
  console.log(`Orelha direita: ${orelhaDir.y}`);
  
  if (alturaCabeca > 0.50) { // 50% da altura da imagem
    alertaElement.textContent = "⚠ Cabeça inclinada para frente!";
    alertaElement.style.color = "orange";
  }
  else if (Math.abs(difAlturaOmbros) > 0.02) { // 3% da altura da imagem
    alertaElement.textContent = "⚠ Ombros desalinhados!";
    alertaElement.style.color = "red";

    if (ombroDir.y < ombroEsq.y) {
      alertaElement.textContent += " Abaixe o ombro esquerdo.";
    } else {
      alertaElement.textContent += " Abaixe o ombro direito.";
    }

    console.log(`Ombros direito: ${ombroDir.y}`);
    console.log(`Ombros esquerdo: ${ombroEsq.y}`);
  } 
  else if (difAlturaOrelhas > 0.02) {
      alertaElement.textContent = "⚠ Cabeça inclinada para a direita!";
      alertaElement.style.color = "purple";
      
  }
  else if (difAlturaOrelhas < -0.02) {
    alertaElement.textContent = "⚠ Cabeça inclinada para a esquerda!";
    alertaElement.style.color = "purple";
    
  }
  else {
    alertaElement.textContent = "✅ Postura correta!";
    alertaElement.style.color = "green";
  }
}

async function initPose() {

  pose.setOptions({
    modelComplexity: 0,
    smoothLandmarks: true,
    enableSegmentation: false,
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5
  });

  pose.onResults(analisarPostura);

  setInterval(async () => {
    await pose.send({ image: videoElement });
  }, 30000);
}

// Evento do botão para verificar agora
btnVerificar.addEventListener("click", async () => {
  alertaElement.textContent = "Verificando postura...";
  alertaElement.style.color = "black";
  await pose.send({ image: videoElement });
});

initCamera();
initPose();
