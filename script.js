const input = document.getElementById("celsius");
const boton = document.getElementById("btnConvertir");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", () => {
  const celsius = parseFloat(input.value);

  if (isNaN(celsius)) {
    resultado.textContent = "⚠️ Ingresa un número válido";
    resultado.style.color = "orange";
    return;
  }

  const fahrenheit = (celsius * 9/5) + 32;

  resultado.textContent = `${celsius}°C = ${fahrenheit.toFixed(2)}°F`;
  resultado.style.color = "#4CAF50";
});