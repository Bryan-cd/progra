let nombre=document.getElementById("n")
let estado=document.getElementById("e")
let boton=document.getElementById("b")
let CAJA=document.getElementById("caja")
let arreglo=[]

boton.addEventListener("click",suma)
function suma() {
const a={
    NOMBRE:nombre.value,
    ESTADO:estado.value
    }
       arreglo.push(a)
    console.log(arreglo)

     CAJA.innerHTML =CAJA.innerHTML +
     `<div>
        <p>${a.NOMBRE}</p>
        <p>${a.ESTADO}</p>
    </div>`
}
