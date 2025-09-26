// Crear copos de nieve animados
const body = document.querySelector('body');

function crearNieve1() {
    const copo = document.createElement('div');
    copo.classList.add('snowflake');
    copo.style.left = Math.random() * 100 + 'vw';
    copo.style.animationDuration = Math.random() * 3 + 2 + 's';
    copo.innerText = '✨';
    body.appendChild(copo);

    setTimeout(() => {
        copo.remosve();
    }, 5000);
}

function crearNieve2() {
    const copo = document.createElement('div');
    copo.classList.add('snowflake');
    copo.style.left = Math.random() * 100 + 'vw';
    copo.style.animationDuration = Math.random() * 3 + 2 + 's';
    copo.innerText = '🎄';
    body.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, 5000);
}

function crearNieve3() {
    const copo = document.createElement('div');
    copo.classList.add('snowflake');
    copo.style.left = Math.random() * 100 + 'vw';
    copo.style.animationDuration = Math.random() * 3 + 2 + 's';
    copo.innerText = '🪅';
    body.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, 5000);
}

function crearNieve4() {
    const copo = document.createElement('div');
    copo.classList.add('snowflake');
    copo.style.left = Math.random() * 100 + 'vw';
    copo.style.animationDuration = Math.random() * 3 + 2 + 's';
    copo.innerText = '🪄';
    body.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, 5000);
}

function crearNieve5() {
    const copo = document.createElement('div');
    copo.classList.add('snowflake');
    copo.style.left = Math.random() * 100 + 'vw';
    copo.style.animationDuration = Math.random() * 3 + 2 + 's';
    copo.innerText = '💖';
    body.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, 5000);
}

setInterval(crearNieve1, 150);
setInterval(crearNieve2, 175);
setInterval(crearNieve3, 200);
setInterval(crearNieve4, 250);
setInterval(crearNieve5, 275);

// Seleccionamos el cursor personalizado
const cursor = document.querySelector('.custom-cursor');

// Evento para mover el cursor
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.pageX + 'px';
  cursor.style.top = e.pageY + 'px';
});

// Evento para cambiar el tamaño y el color del cursor al hacer clic
document.addEventListener('mousedown', () => {
  cursor.style.transform = 'scale(1.5)';
  cursor.style.background = 'radial-gradient(🌟, #32CD32, #008000, #004000)';
});

document.addEventListener('mouseup', () => {
  cursor.style.transform = 'scale(1)';
  cursor.style.background = 'radial-gradient(🌟, #ff4444, #ffa500, #fff)';
});






const target = new Date('2025-12-25T18:00:00-06:00').getTime();

const elDays = document.getElementById('cd-days');
const elHours = document.getElementById('cd-hours');
const elMins = document.getElementById('cd-mins');
const elSecs = document.getElementById('cd-secs');
const doneMsg = document.getElementById('cd-done');

const tick = () => {
  const now = Date.now();
  let diff = target - now;

  if (diff <= 0) {
    elDays.textContent = '00';
    elHours.textContent = '00';
    elMins.textContent = '00';
    elSecs.textContent = '00';
    doneMsg.style.display = 'block';
    clearInterval(timer);
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= d * (1000 * 60 * 60 * 24);

  const h = Math.floor(diff / (1000 * 60 * 60));
  diff -= h * (1000 * 60 * 60);

  const m = Math.floor(diff / (1000 * 60));
  diff -= m * (1000 * 60);

  const s = Math.floor(diff / 1000);

  // Formato con dos dígitos
  elDays.textContent  = String(d).padStart(2, '0');
  elHours.textContent = String(h).padStart(2, '0');
  elMins.textContent  = String(m).padStart(2, '0');
  elSecs.textContent  = String(s).padStart(2, '0');
};

const timer = setInterval(tick, 1000);
tick(); // primer dibujo inmediato