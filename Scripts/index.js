const btnMostrar = document.getElementById("Btn_views");

function mostrar() {

    const nombre = document.getElementById("Txt_name").value;
    const correo = document.getElementById("Txt_email").value;
    const genero = document.getElementById("Txt_genero").value;
    const trabajo = document.getElementById("Txt_trabajo").value;

    const textarea = document.getElementById("textarea");

    textarea.value +=
    `\nNombre: ${nombre}
    Correo: ${correo}
    Genero: ${genero}
    Trabajo: ${trabajo}\n`;
}

btnMostrar.addEventListener("click", mostrar);

