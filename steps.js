const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

let usuarioAutenticado = false;
let libroDisponible = false;
let solicitudProcesada = false;
let tiempoEntregaMinutos = 0;

Given('que el usuario se identifica con su huella dactilar', function () {
    // Simula la identificación biométrica mencionada en el caso de estudio 
    usuarioAutenticado = true;
});

Given('el libro {string} está disponible en la estantería móvil', function (libro) {
    // Simula la localización en estanterías móviles robotizadas 
    libroDisponible = true;
});

When('el usuario solicita el libro desde la aplicación', function () {
    // Simula la solicitud vía App Móvil 
    if (usuarioAutenticado && libroDisponible) {
        solicitudProcesada = true;
        tiempoEntregaMinutos = 2; // Simulamos que tardó 2 minutos
    }
});

Then('el sistema debe entregar el libro en la zona de entrega', function () {
    // Valida que el brazo robótico envió el material 
    expect(solicitudProcesada).to.equal(true);
});

Then('el tiempo de espera debe ser menor a 3 minutos', function () {
    // Valida el requisito de tiempo máximo de entrega 
    expect(tiempoEntregaMinutos).to.be.below(3);
});