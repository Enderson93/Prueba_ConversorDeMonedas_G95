const apiMonedas = "https://mindicador.cl/api/"
const cantidadPesos = document.querySelector("#cantidadPesos")
const tipoDeMoneda = document.querySelector("#tipoDeMoneda")
const btnBuscar = document.querySelector("#btnBuscar")
const graficoMoneda = document.querySelector("#grafico")
const resultadoMoneda = document.querySelector("#resultadoMoneda")


  async function obtenerDatos() {
 const respuestaMonedas = await fetch(apiMonedas);
 const monedas = await respuestaMonedas.json();
 return monedas;
}

async function cargarMonedas() {
    const data = await obtenerDatos();
    const monedasValidas = Object.keys(data).filter(key => {
        const item = data[key];
        return item && item.valor && typeof item.valor === "number"
            && item.unidad_medida.toLowerCase() !== "porcentaje";
    });

    monedasValidas.forEach(key => {
        const item = data[key];
        const option = document.createElement("option");
        option.value = key;
        option.textContent = item.nombre;
        tipoDeMoneda.appendChild(option);
    });
}

async function convertirMoneda() {
    const pesos = Number(cantidadPesos.value);
    const moneda = tipoDeMoneda.value;
    if (!pesos || !moneda) return alert("Completa los campos");

    const data = await obtenerDatos();
    const valorMoneda = data[moneda].valor;
    const resultado = (pesos / valorMoneda).toFixed(2);
    resultadoMoneda.textContent = `Resultado: $${resultado} ${data[moneda].nombre}`;
}

document.getElementById("btnBuscar").addEventListener("click", convertirMoneda);
cargarMonedas();