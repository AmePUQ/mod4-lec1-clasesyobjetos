// Clase Alumno
class Alumno {
  constructor(nombre, edad, carrera) {
    this.nombre = nombre;
    this.edad = edad;
    this.carrera = carrera;
  }

  mostrarInfo() {
    console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, Carrera: ${this.carrera}`);
  }
}

let alumno1 = new Alumno("América", 41, "Desarrollo Full Stack JavaScript");
alumno1.mostrarInfo();


// Clase Banda Musical
class BandaMusical {
  constructor(nombre, genero, integrantes, discos) {
    this.nombre = nombre;
    this.genero = genero;
    this.integrantes = integrantes;
    this.discos = discos;
  }

  mostrarInfo() {
    console.log(`Banda: ${this.nombre}, Género: ${this.genero}, Integrantes: ${this.integrantes}`);
  }

  listarDiscos() {
    console.log("Discos: " + this.discos.join(", "));
  }
}

let banda1 = new BandaMusical(
  "Oasis",
  "Britpop / Rock",
  5,
  ["Definitely Maybe", "(What's the Story) Morning Glory?", "Be Here Now"]
);

banda1.mostrarInfo();
banda1.listarDiscos();


// Clase Perro
class Perro {
  constructor(nombre, raza, edad) {
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
  }

  mostrarInfo() {
    console.log(`Nombre: ${this.nombre}, Raza: ${this.raza}, Edad: ${this.edad}`);
  }

  ladrar() {
    console.log("Guau guau!");
  }
} 

let perro1 = new Perro("Caluga", "Poodle mestiza", 12);
perro1.mostrarInfo();
perro1.ladrar();