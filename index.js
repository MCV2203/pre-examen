console.log("Hola")

const boton = document.querySelector("#btn")
const miDiv = document.querySelector("#contenedor")
const limpiar = document.querySelector("#limpio")

const texto = document.querySelector("#inp")
const selector = document.querySelector("#select")
const miListas = document.querySelector("#listaAlumno")
const anadir = document.querySelector("#insertar")

const foto = document.querySelector("#foto")
const miFoto = document.querySelector("#miFoto")
const miFoto2 = document.querySelector("#miFoto2")

boton.addEventListener("click", Mostrar)

limpiar.addEventListener("click", Remove)

function Mostrar(){
    btn = console.log("Boton Pulsado")
    miDiv.innerHTML = "Texto desde JS"
    miDiv.classList.add ("divContenido")
}

function Remove(){
    miDiv.classList.remove("divContenido")
}

anadir.addEventListener("click", alumnos)

function alumnos(){
    miListas.innerHTML = miListas.value + texto.value + " - " + selector.value
}

foto.addEventListener ("click", imagen)

function imagen (){
    miFoto2.innerHTML = `<img src=" ${miFoto.value} ">`
}

const guitarras = [
  {
    id: 1,
    marca: "Fender",
    modelo: "Stratocaster",
    tipo: "Eléctrica",
    precio: 1200
  },
  {
    id: 2,
    marca: "Gibson",
    modelo: "Les Paul",
    tipo: "Eléctrica",
    precio: 1800
  },
  {
    id: 3,
    marca: "Yamaha",
    modelo: "FG800",
    tipo: "Acústica",
    precio: 250
  },
 {
    id: 4,
    marca: "Fender",
    modelo: "Telecaster",
    tipo: "Eléctrica",
    precio: 1200
  }

 ];

 const guitar = document.querySelector("#guitarrass")

guitarras.forEach(guitarra => {
  guitar.innerHTML += `
  <div class="guitar">
    <h3>${guitarra.marca}</h3>
    <p>Modelo: ${guitarra.modelo}</p>
    <p>Tipo: ${guitarra.tipo}</p>
    <p>Precio: ${guitarra.precio}€</p>
  </div>  
`;})