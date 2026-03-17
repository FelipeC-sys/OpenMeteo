export async function buscarCiudad(nombre) {
    try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${nombre}`);
        const data = await res.json();
        return data.results[0];
    } catch (error) {
        console.error(error);
    }
}

export async function obtenerClima(lat, lon) {
    try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        const data = await res.json();
        return data.current_weather;
    } catch (error) {
        console.error(error);
    }
}