let estado = 0; 
// 0 = verde
// 1 = amarillo
// 2 = rojo

function cambiarSemaforo(){

    estado++;

    if(estado > 2){
        estado = 0;
    }

    // apagar todos
    document.getElementById("verde").classList.remove("activo");
    document.getElementById("amarillo").classList.remove("activo");
    document.getElementById("rojo").classList.remove("activo");

    // activar según estado
    if(estado === 0){
        document.getElementById("verde").classList.add("activo");
    }

    if(estado === 1){
        document.getElementById("amarillo").classList.add("activo");
    }

    if(estado === 2){
        document.getElementById("rojo").classList.add("activo");
        alert("PELIGRO: Puerta comprometida, Ve aver que pasa. Presiona ACEPTAR para continuar");
    }
}

// iniciar en verde
cambiarSemaforo();

