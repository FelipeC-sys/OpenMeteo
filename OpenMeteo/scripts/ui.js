export function mostrar(data) {
    const div = document.getElementById("resultado");

    div.innerHTML = `
        <div class="card">
            <h2>${data.ciudad}</h2>
            <p>Viento: ${data.clima.windspeed}</p>
            <p>Temperatura: ${data.clima.temperature} °C</p>
            <p>Hora: ${data.clima.time}🕒</p>
        </div>
    `;
}

export function error(msg) {
    document.getElementById("resultado").innerHTML = `<p>${msg}</p>`;
}