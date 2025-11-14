class Matrix {
  rows;
  cols;
  data;

  //CONSTRUCTOR Y FUNCIONES BÁSICAS 

  constructor(rowsParam, colsParam, defaultValue = 0) {
    this.rows = rowsParam;
    this.cols = colsParam;
    this.data = [];

    for (let i = 0; i < rowsParam; i++) {
      const rowTemp = [];
      for (let j = 0; j < colsParam; j++) {
        rowTemp.push(defaultValue);
      }
      this.data.push(rowTemp);
    }
  }
  isValidPosition(row, col) {
    return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
  }

  setValue(row, col, value) {
    if (this.isValidPosition(row, col)) {
      this.data[row][col] = value;
    }
  }

  getValue(row, col) {
    return this.isValidPosition(row, col) ? this.data[row][col] : null;
  }

  fill(value) {
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        this.data[i][j] = value;
      }
    }
  }

  fillRandom(min, max) {
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        const random = Math.floor(Math.random() * (max - min + 1)) + min;
        this.data[i][j] = random;
      }
    }
  }

  print() {
    console.log(this.data.map(row => row.join('\t')).join('\n'));
  }

    
    //EJERCICIOS 89 al 98
    
    //ejercicio89. Tablero de ajedrez
    ejercicio89() {
        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < this.cols; j++) {
                this.data[i][j] = (i + j) % 2 === 0 ? 1 : 0;
            }
        }
    }

    //ejercicio90. Rotar 90° horario
    ejercicio90() {
        const n = this.rows;
        const nueva = Array.from({ length: n }, () => Array(n).fill(0));

        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                nueva[j][n - 1 - i] = this.data[i][j];
            }
        }

        this.data = nueva;
    }

    //ejercicio91. Espiral doble
    ejercicio91() {
        this.fill(0);

        let arriba = 0, abajo = this.rows - 1;
        let izquierda = 0, derecha = this.cols - 1;

        let c1 = 1;
        let c2 = this.rows * this.cols;

        while (arriba <= abajo && izquierda <= derecha) {
            for (let j = izquierda; j <= derecha; j++) this.data[arriba][j] = c1++;
            arriba++;

            for (let j = derecha; j >= izquierda; j--) this.data[abajo][j] = c2--;
            abajo--;
        }
    }

    //ejercicio92. Contar filas palíndromas
    ejercicio92() {
        let count = 0;

        for (let i = 0; i < this.rows; i++) {
            const fila = this.data[i];
            const rev = [...fila].reverse();
            if (fila.join() === rev.join()) count++;
        }

        console.log("Filas palíndromas:", count);
        return count;
    }

    //ejercicio93. Anillos alternados
    ejercicio93() {
        const capas = Math.ceil(this.rows / 2);

        for (let k = 0; k < capas; k++) {
            const val = k % 2 === 0 ? 1 : 0;

            const top = k;
            const bottom = this.rows - 1 - k;
            const left = k;
            const right = this.cols - 1 - k;

            for (let j = left; j <= right; j++) this.data[top][j] = val;
            for (let j = left; j <= right; j++) this.data[bottom][j] = val;
            for (let i = top; i <= bottom; i++) this.data[i][left] = val;
            for (let i = top; i <= bottom; i++) this.data[i][right] = val;
        }
    }

    //ejercicio94. Comparar diagonales
    ejercicio94() {
        let dp = 0, ds = 0;
        const n = this.rows;

        for (let i = 0; i < n; i++) {
            dp += this.data[i][i];
            ds += this.data[i][n - 1 - i];
        }

        console.log("Diag. Principal:", dp);
        console.log("Diag. Secundaria:", ds);
        console.log("Iguales:", dp === ds);
    }

    //ejercicio95. Serpiente diagonal
    ejercicio95() {
        const n = this.rows;
        let contador = 1;

        for (let d = 0; d < 2 * n - 1; d++) {
            const diag = [];

            for (let i = 0; i < n; i++) {
                const j = d - i;
                if (j >= 0 && j < n) diag.push([i, j]);
            }

            if (d % 2 === 0) diag.reverse();

            for (const [i, j] of diag) {
                this.data[i][j] = contador++;
            }
        }
    }

    //ejercicio96. Matriz mágica
    ejercicio96() {
        const n = this.rows;
        const objetivo = this.data[0].reduce((a, b) => a + b, 0);

        // Filas
        for (let i = 0; i < n; i++) {
            if (this.data[i].reduce((a, b) => a + b, 0) !== objetivo) {
                console.log("No es mágica");
                return;
            }
        }

        // Columnas
        for (let j = 0; j < n; j++) {
            let sum = 0;
            for (let i = 0; i < n; i++) sum += this.data[i][j];
            if (sum !== objetivo) {
                console.log("No es mágica");
                return;
            }
        }

        // Diagonales
        let dp = 0, ds = 0;
        for (let i = 0; i < n; i++) {
            dp += this.data[i][i];
            ds += this.data[i][n - 1 - i];
        }

        console.log(dp === objetivo && ds === objetivo ? "Es mágica" : "No es mágica");
    }

    //ejercicio97. Triángulo superior izquierdo
    ejercicio97() {
        const n = this.rows;

        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                this.data[i][j] = (i + j < n) ? 1 : 0;
            }
        }
    }

    //ejercicio98. Flecha doble
    ejercicio98() {
        this.fill(0);

        const n = this.rows;
        const c = Math.floor(n / 2);

        for (let i = 0; i < n; i++) {
            this.data[i][c] = 1;
            this.data[i][i] = 1;
            this.data[i][n - 1 - i] = 1;
        }
    }
}
