

const clock = () => {
    const clock = document.getElementById('clock');

    const date = new Date();
    const hour = date.getHours();
    const minute = date.getMinutes();
    const second = date.getSeconds();
    clock.textContent = `${(hour.toString().length === 1) ? '0' + hour : hour}:${(minute.toString().length === 1) ? '0' + minute : minute}:${(second.toString().length === 1) ? '0' + second : second}`;

}
clock();
setInterval(clock, 1000);



// const timer = document.querySelector('.timer');
const btnRestart = document.querySelector('[data-stop]');
const btnStart = document.querySelector('[data-start]');
const stopwatch = document.querySelector('[data-stopwatch]');
const container = document.querySelector('[data-container]');

let secundomerID;

btnRestart.addEventListener('click', () => {
    switch (btnRestart.textContent){
        case 'Круг': {
            const value = document.createElement('p');
            value.textContent = stopwatch.textContent;
            container.appendChild(value);
            break
        }
        case 'Сброс': {
            hour = 0;
            minute = 0;
            second = 0;
            milsecond = 0;
            stopwatch.textContent = '00 : 00 : 00 : 00';
            container.innerHTML = '';
            break
        }
    }


})

btnStart.addEventListener('click', () => {
    switch (btnStart.textContent) {
        case 'Старт': {
            secundomerID = setInterval(timer, 10);
            btnStart.textContent = 'Пауза';
            btnRestart.textContent = 'Круг';
            break;
        }
        case 'Пауза': {
            clearInterval(secundomerID);
            btnStart.textContent = 'Старт';
            btnRestart.textContent = 'Сброс';
        }
    }

})


let hour = 0;
let minute = 0;
let second = 0;
let milsecond = 0;

const timer = () => {
    if (milsecond < 100) {
        milsecond++;
    } if (milsecond === 100) {
        milsecond = 0;
        second++;
    } if (second === 60) {
        second = 0;
        minute++;
    } if (minute === 60) {
        minute = 0;
        hour++;
    }

    const stopwatch = document.querySelector('[data-stopwatch]');
    stopwatch.textContent = `${(hour.toString().length === 1) ? '0' + hour : hour} : ${(minute.toString().length === 1) ? '0' + minute : minute} : ${(second.toString().length === 1) ? '0' + second : second} : ${(milsecond.toString().length === 1) ? '0' + milsecond : milsecond}`;
}






