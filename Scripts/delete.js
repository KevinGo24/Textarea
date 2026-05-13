const btnEliminar = document.getElementById("Btn_delete");

function eliminar(){

    document.getElementById("textarea").value = "";

}

btnEliminar.addEventListener("click", eliminar);