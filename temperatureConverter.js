// temperatureConverter.ts
var celsius = 37;
var fahrenheit = 98.6;
// Celsius to Fahrenheit
var cToF = (celsius * 9 / 5) + 32;
// Fahrenheit to Celsius
var fToC = (fahrenheit - 32) * 5 / 9;
console.log("=== Temperature Converter ===");
console.log(celsius + "°C = " + cToF.toFixed(2) + "°F");
console.log(fahrenheit + "°F = " + fToC.toFixed(2) + "°C");
