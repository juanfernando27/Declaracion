document.addEventListener('DOMContentLoaded', () => {
    // Referencias a los elementos del DOM
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const proposalSection = document.getElementById('proposal-section');
    const proposalSuccessSection = document.getElementById('proposal-success-section'); 
    const finalBackgroundImage = document.getElementById('final-background-image');

    // Variables de control de tamaño para el efecto cómico
    let yesScale = 1; // Escala inicial para el botón SÍ
    let noScale = 1;  // Escala inicial para el botón NO
    const scaleIncrement = 0.15; // Cuánto se agranda o achica en cada "No"

    // Manejador para la respuesta NEGATIVA (No, pero en broma)
    btnNo.addEventListener('click', () => {
        // 1. Aumentar la escala del botón SÍ
        yesScale += scaleIncrement;
        btnYes.style.transform = `scale(${yesScale})`;
        
        // 2. Disminuir la escala del botón NO
        noScale -= scaleIncrement;
        // Asegura que no se haga demasiado pequeño, un mínimo de 0.2 de escala es suficiente.
        noScale = Math.max(0.2, noScale); 
        btnNo.style.transform = `scale(${noScale})`;
        
        // 3. Opcional: Cambiar el texto de No para hacerlo más insistente
        const currentText = btnNo.textContent.trim().split(' ')[0];
        if (currentText === 'No') {
            btnNo.innerHTML = `¿Segura? 😥`;
        } else if (currentText === '¿Segura?') {
            btnNo.innerHTML = `¡Piensa Bien! 🤔`;
        } else if (currentText === '¡Piensa') {
            btnNo.innerHTML = `No. Es **Sí**! 😉`;
        } else if (currentText === 'No.') {
            btnNo.innerHTML = `¡Intentemos otra vez! 🔄`;
        } else {
            btnNo.innerHTML = `No 💔`;
        }
        
        console.log(`Botón NO presionado. Sí: ${yesScale.toFixed(2)}, No: ${noScale.toFixed(2)}`);
    });
    
    // Manejador para la respuesta POSITIVA (¡Sí!)
    btnYes.addEventListener('click', () => {
        // 1. Ocultar la sección de la pregunta y el carrusel
        proposalSection.classList.add('d-none');
        document.getElementById('proposalCarousel').classList.add('d-none'); 
        
        // 2. Establecer la foto específica para el éxito (Imagenes/foto12.jpg)
        finalBackgroundImage.style.backgroundImage = `url('Imagenes/foto12.jpg')`;
        
        // 3. Mostrar la sección de éxito
        proposalSuccessSection.classList.remove('d-none');
        
        console.log(`¡HA DICHO SÍ! 🎉 Usando foto 12 como portada de éxito.`);
    });
    
    // Inicializar el ícono de corazón para Font Awesome
    document.getElementById('beating-heart').classList.add('fa-solid'); 
});