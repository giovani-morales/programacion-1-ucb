
// 🧍 Clase Pasajero
class Pasajero {
  constructor(nombre, edad, genero, tipoBoleto) {
    this.nombre = nombre;
    this.edad = edad;
    this.genero = genero;
    this.tipoBoleto = tipoBoleto;
  }

  mostrarInformacion() {
    return `${this.nombre}, Edad: ${this.edad}, Género: ${this.genero}, Boleto: ${this.tipoBoleto}`;
  }
}

// 🛶 Clase BoteRescate
class BoteRescate {
  constructor(capacidad) {
    this.capacidad = capacidad;
    this.ocupantes = [];
  }

  agregarPasajero(pasajero) {
    if (this.ocupantes.length < this.capacidad) {
      this.ocupantes.push(pasajero);
      return true;
    }
    return false;
  }

  mostrarOcupantes() {
    if (this.ocupantes.length === 0) {
      return 'Este bote está vacío.';
    }
    return this.ocupantes.map(p => p.mostrarInformacion()).join('\n');
  }
}

// 🚨 Algoritmo de evacuación
function evacuacion(pasajeros, botes) {
  // 1. Ordenar: Mujeres primero, luego hombres. Dentro del género, menor edad primero.
  pasajeros.sort((a, b) => {
    if (a.genero === b.genero) {
      return a.edad - b.edad;
    }
    return a.genero === 'Femenino' ? -1 : 1;
  });

  const pasajerosNoAsignados = [];

  // 2. Asignar a botes
  for (let pasajero of pasajeros) {
    let asignado = false;
    for (let bote of botes) {
      if (bote.agregarPasajero(pasajero)) {
        asignado = true;
        break;
      }
    }
    if (!asignado) {
      pasajerosNoAsignados.push(pasajero);
    }
  }

  // 3. Mostrar resultados
  console.log('=== Ocupantes de cada bote ===');
  botes.forEach((bote, index) => {
    console.log(`\n🛶 Bote ${index + 1} (Capacidad: ${bote.capacidad}):`);
    console.log(bote.mostrarOcupantes());
  });

  // 4. Mostrar los que no subieron
  console.log('\n=== Pasajeros que no lograron subir a un bote ===');
  if (pasajerosNoAsignados.length === 0) {
    console.log('✅ Todos los pasajeros fueron evacuados.');
  } else {
    pasajerosNoAsignados.forEach(p => {
      console.log(p.mostrarInformacion());
    });
  }
}
