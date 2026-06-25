const imagenes = [

"imagenes/casual de frente.jpeg",
"imagenes/casual de lado.jpeg",

"imagenes/conjunto beich mas de lado.jpeg",
"imagenes/conjunto beich de espalda.jpeg",

"imagenes/vestido rosa medio lado izquierdo.jpeg",

"imagenes/vestido rojo elegante de frente.jpeg"

];

let indice = 0;

const muneca = document.getElementById("muneca");

function animar(){

    muneca.src = imagenes[indice];

    indice++;

    if(indice >= imagenes.length){
        indice = 0;
    }

}

animar();

setInterval(animar,1500);