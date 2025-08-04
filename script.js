document.addEventListener('DOMContentLoaded', () => {
    const siBtn = document.getElementById('si-btn');
    const noBtn = document.getElementById('no-btn');
    const respuestaSi = document.getElementById('respuesta-si');
    const respuestaNo = document.getElementById('respuesta-no');
    const buttonsContainer = document.querySelector('.buttons-container');
    const question = document.querySelector('.question');
    const lluviaTeAmoContainer = document.querySelector('.lluvia-te-amo');
    const musicaFondo = document.getElementById('musica-fondo');

    // Función para crear "Te Amo"
    const crearTeAmo = () => {
        const teAmo = document.createElement('div');
        teAmo.classList.add('te-amo');
        teAmo.textContent = 'Te Amo';
        teAmo.style.left = `${Math.random() * 100}vw`;
        teAmo.style.animationDuration = `${Math.random() * 2 + 3}s`;
        teAmo.style.opacity = `${Math.random() * 0.5 + 0.5}`;
        teAmo.style.fontSize = `${Math.random() * 1.5 + 1}em`;
        lluviaTeAmoContainer.appendChild(teAmo);

        setTimeout(() => {
            teAmo.remove();
        }, parseFloat(teAmo.style.animationDuration) * 1000);
    };

    // Crea la lluvia de "Te Amo"
    setInterval(crearTeAmo, 200);

    // Función para reproducir la música
    const reproducirMusica = () => {
        musicaFondo.play().catch(error => {
            // Manejar errores si la reproducción falla por alguna razón
            console.error("Error al intentar reproducir la música:", error);
        });
        // Eliminar los listeners para que la música solo se active una vez
        siBtn.removeEventListener('click', reproducirMusica);
        noBtn.removeEventListener('click', reproducirMusica);
    };

    // Agregar el evento a ambos botones
    siBtn.addEventListener('click', reproducirMusica);
    noBtn.addEventListener('click', reproducirMusica);

    // Evento para el botón "Sí"
    siBtn.addEventListener('click', () => {
        buttonsContainer.classList.add('hidden');
        respuestaSi.classList.remove('hidden');
        respuestaSi.classList.add('visible');
        question.classList.add('hidden');
    });

    // Evento para el botón "No"
    noBtn.addEventListener('click', () => {
        noBtn.classList.add('hidden');
        respuestaNo.classList.remove('hidden');
        respuestaNo.classList.add('visible');
        
        setTimeout(() => {
            if (siBtn.classList.contains('hidden')) {
                siBtn.classList.remove('hidden');
            }
            noBtn.classList.remove('hidden');
            noBtn.style.display = 'none';
        }, 1500);
    });
});