export function guardar(data) {
    localStorage.setItem("clima", JSON.stringify(data));
}

export function cargar() {
    return JSON.parse(localStorage.getItem("clima"));
}