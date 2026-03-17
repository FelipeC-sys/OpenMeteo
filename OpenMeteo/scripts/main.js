import { buscarCiudad, obtenerClima } from "./service.js";
import { mostrar, error } from "./ui.js";
import { guardar, cargar } from "./persistance.js";

document.getElementById("form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("ciudad").value;

    try {
        const ciudad = await buscarCiudad(nombre);

        if (!ciudad) {
            error("Ciudad no encontrada");
            return;
        }

        const clima = await obtenerClima(ciudad.latitude, ciudad.longitude);

        const data = {
            ciudad: ciudad.name,
            clima: clima
        };

        mostrar(data);
        guardar(data);

    } catch (err) {
        error("Error al consultar API");
    }
});

// cargar datos al iniciar
window.addEventListener("load", () => {
    const data = cargar();
    if (data) mostrar(data);
});