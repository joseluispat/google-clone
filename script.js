let input = document.getElementById("buscar");

input.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        let texto = input.value;

        window.location.href = "https://www.google.com/search?q=" + encodeURIComponent(texto);

    }

});

let boton = document.getElementById("botonBuscar");
boton.addEventListener("click", function(){

    let texto = input.value;

    window.location.href = "https://www.google.com/search?q=" + encodeURIComponent(texto);

});

let botonS = document.getElementById("botonSuerte");
botonS.addEventListener("click", function(){

    window.location.href = "https://doodles.google";

});