let horasInput = document.querySelector('#horas');
let minutosInput = document.querySelector('#minutos');
let segundosInput = document.querySelector('#segundos');

setInterval(() => {
    let date = new Date();

    let horas = date.getHours();
    let minutes = date.getMinutes();
    let segundos = date.getSeconds();

    if (segundos < 10) {
        segundos = `0${segundos}`;
    }

    horasInput.innerHTML = horas;
    minutosInput.innerHTML = minutes;
    segundosInput.innerHTML = segundos;

}, 1000);