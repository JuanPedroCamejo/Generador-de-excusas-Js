window.onload = function() {

let who = ['El perro', 'Mi abuela', 'El cartero', 'Mi pájaro'];
let action = ['se comió', 'se orinó en', 'aplastó', 'rompió'];
let what = ['mi tarea', 'mi teléfono', 'el coche'];
let when = ['antes de la clase', 'cuando estaba durmiendo', 'mientras hacía ejercicio', 'durante el almuerzo', 'mientras yo estudiaba'];

let whoRandom = who[Math.floor(Math.random() * who.length)];
let actionRandom = action[Math.floor(Math.random() * action.length)];
let whatRandom = what[Math.floor(Math.random() * what.length)];
let whenRandom = when[Math.floor(Math.random() * when.length)];

let excuse = whoRandom + " " + actionRandom + " " + whatRandom + " " + whenRandom;

document.querySelector("#excuse").innerHTML = excuse;

};