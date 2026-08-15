const fotos = [
    {
        imagen: "fotos/_DSC0420.jpg",
        nombre: "Cristhian",
        fecha: "14 de agosto de 2026",
        instagram: "@cristhian"
    },
    {
        imagen: "fotos/Olinguito 2.jpg",
        nombre: "María",
        fecha: "14 de agosto de 2026",
        instagram: "@maria"
    }
];

let fotoActual = 0;

function mostrarFoto() {
    const foto = fotos[fotoActual];

    document.getElementById("photo").src = foto.imagen;
    document.getElementById("photo-name").textContent = foto.nombre;
    document.getElementById("photo-date").textContent = foto.fecha;
    document.getElementById("photo-instagram").textContent = foto.instagram;
}

function siguienteFoto() {

    const photoContainer = document.querySelector(".photo-container");
    const photoInfo = document.querySelector(".photo-info");

    photoContainer.classList.add("fade-out");
    photoInfo.classList.add("fade-out");

    setTimeout(() => {

        fotoActual++;

        if (fotoActual >= fotos.length) {
            fotoActual = 0;
        }

        mostrarFoto();

        photoContainer.classList.remove("fade-out");
        photoInfo.classList.remove("fade-out");

    }, 1000);
}

mostrarFoto();

setInterval(siguienteFoto, 5000);
