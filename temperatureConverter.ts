// temperatureConverter.ts

const celsius: number = 37;
const fahrenheit: number = 98.6;

// Celsius to Fahrenheit
const cToF: number = (celsius * 9/5) + 32;

// Fahrenheit to Celsius
const fToC: number = (fahrenheit - 32) * 5/9;

console.log("=== Temperature Converter ===");
console.log(celsius + "°C = " + cToF.toFixed(2) + "°F");
console.log(fahrenheit + "°F = " + fToC.toFixed(2) + "°C");