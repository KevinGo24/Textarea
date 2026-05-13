const btnActualizar = document.getElementById("Btn_update");

function actualizar(){

    const nombre = document.getElementById("Txt_name").value;
    const correo = document.getElementById("Txt_email").value;
    const genero = document.getElementById("Txt_genero").value;
    const trabajo = document.getElementById("Txt_trabajo").value;

    const textarea = document.getElementById("textarea");

    textarea.value =
    `Nombre: ${nombre}
    Correo: ${correo}
    Genero: ${genero}
    Trabajo: ${trabajo}`;

}

btnActualizar.addEventListener("click", actualizar);