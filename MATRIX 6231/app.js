// Elementos del DOM para Ejercicios (89-98)
const canvas = document.getElementById('matrixCanvas');
const fillButton = document.getElementById('fillBtn');
const clearButton = document.getElementById('clearBtn');
const ejercicio89Btn = document.getElementById('ejercicio89Btn');
const ejercicio90Btn = document.getElementById('ejercicio90Btn');
const ejercicio91Btn = document.getElementById('ejercicio91Btn');
const ejercicio92Btn = document.getElementById('ejercicio92Btn');
const ejercicio93Btn = document.getElementById('ejercicio93Btn');
const ejercicio94Btn = document.getElementById('ejercicio94Btn');
const ejercicio95Btn = document.getElementById('ejercicio95Btn');
const ejercicio96Btn = document.getElementById('ejercicio96Btn');
const ejercicio97Btn = document.getElementById('ejercicio97Btn');
const ejercicio98Btn = document.getElementById('ejercicio98Btn');


// Contexto de dibujo
const context = canvas.getContext('2d');

// Instancia de la CLASS matrix (Se asume una matriz de 10x10)
const matrix = new Matrix(5, 5, 0);

// Inicializa el canvas y dibuja la matriz
function initializeCanvas() {
  drawMatrix();
  window.addEventListener('resize', drawMatrix);
  fillButton.addEventListener('click', fillMatrix);
  clearButton.addEventListener('click', clearCanvas);
  
  // LISTENERS EJERCICIOS (89-98)
  ejercicio89Btn.addEventListener('click', ejercicio89BtnApp);
  ejercicio90Btn.addEventListener('click', ejercicio90BtnApp);
  ejercicio91Btn.addEventListener('click', ejercicio91BtnApp);
  ejercicio92Btn.addEventListener('click', ejercicio92BtnApp);
  ejercicio93Btn.addEventListener('click', ejercicio93BtnApp);
  ejercicio94Btn.addEventListener('click', ejercicio94BtnApp);
  ejercicio95Btn.addEventListener('click', ejercicio95BtnApp);
  ejercicio96Btn.addEventListener('click', ejercicio96BtnApp);
  ejercicio97Btn.addEventListener('click', ejercicio97BtnApp);
  ejercicio98Btn.addEventListener('click', ejercicio98BtnApp);
}

// Dibuja la matriz en el canvas
function drawMatrix() {
  const width = canvas.width = canvas.clientWidth;
  const height = canvas.height = canvas.clientHeight;
  const cellWidth = width / matrix.cols;
  const cellHeight = height / matrix.rows;

  context.clearRect(0, 0, width, height);
  // Ajustar el tamaño de la fuente basado en el tamaño de la celda
  context.font = `${Math.min(cellWidth, cellHeight) / 3}px Arial`; 
  context.textAlign = 'center';
  context.textBaseline = 'middle';

  for (let row = 0; row < matrix.rows; row++) {
    for (let col = 0; col < matrix.cols; col++) {
      const x = col * cellWidth;
      const y = row * cellHeight;
      const value = matrix.getValue(row, col);

      context.strokeRect(x, y, cellWidth, cellHeight);
      context.fillText(value, x + cellWidth / 2, y + cellHeight / 2);
    }
  }
}

// Llena la matriz con valores aleatorios y la dibuja
function fillMatrix() {
  // Llenar con números aleatorios entre 0 y 9 para visualización simple
  matrix.fillRandom(0, 9); 
  drawMatrix();
}

// Limpia el canvas
function clearCanvas() {
  context.clearRect(0, 0, canvas.width, canvas.height);
}

// FUNCIONES APP EJERCICIOS (89-98)
function ejercicio89BtnApp() { 
  matrix.ejercicio89(); 
  drawMatrix(); 
}
function ejercicio90BtnApp() { 
  matrix.ejercicio90(); 
  drawMatrix(); 
}
function ejercicio91BtnApp() { 
  matrix.ejercicio91(); 
  drawMatrix(); 
}
function ejercicio92BtnApp() { 
  matrix.ejercicio92(); 
  drawMatrix(); 
}
function ejercicio93BtnApp() { 
  matrix.ejercicio93(); 
  drawMatrix(); 
}
function ejercicio94BtnApp() { 
  matrix.ejercicio94(); 
  drawMatrix(); 
}
function ejercicio95BtnApp() { 
  matrix.ejercicio95(); 
  drawMatrix(); 
}
function ejercicio96BtnApp() { 
  matrix.ejercicio96(); 
  drawMatrix(); 
}
function ejercicio97BtnApp() { 
  matrix.ejercicio97(); 
  drawMatrix(); 
}
function ejercicio98BtnApp() { 
  matrix.ejercicio98(); 
  drawMatrix(); 
}

// Inicializa el canvas cuando el DOM esté listo
initializeCanvas();