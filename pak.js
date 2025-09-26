// Crear copos de nieve animados
const body = document.querySelector('body');

function crearNieve1() {
    const copo = document.createElement('div');
    copo.classList.add('snowflake');
    copo.style.left = Math.random() * 100 + 'vw';
    copo.style.animationDuration = Math.random() * 3 + 2 + 's';
    copo.innerText = '🛒';
    body.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, 5000);
}

function crearNieve2() {
    const copo = document.createElement('div');
    copo.classList.add('snowflake');
    copo.style.left = Math.random() * 100 + 'vw';
    copo.style.animationDuration = Math.random() * 3 + 2 + 's';
    copo.innerText = '🎁';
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
    copo.innerText = '🖍️';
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
    copo.innerText = '✂️';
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
    copo.innerText = '🧮';
    body.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, 5000);
}

function crearNieve6() {
    const copo = document.createElement('div');
    copo.classList.add('snowflake');
    copo.style.left = Math.random() * 100 + 'vw';
    copo.style.animationDuration = Math.random() * 3 + 2 + 's';
    copo.innerText = '🪜';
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
setInterval(crearNieve6, 190);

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