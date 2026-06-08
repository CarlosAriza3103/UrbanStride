
// BOTÓN DE COMPRA
// Cambia temporalmente el texto
// y aplica una animación al hacer clic.


// Selecciona el botón de compra
const boton = document.querySelector(".btn-combo");

// Verifica que el botón exista
if(boton){

    // Evento al hacer clic en el botón
    boton.addEventListener("click", () => {

        // Cambia el texto del botón
        boton.innerHTML = "✓ Agregado al carrito";

        // Aplica un efecto de aumento
        boton.style.transform = "scale(1.2)";

        // Después de 2 segundos vuelve al estado original
        setTimeout(() => {

            boton.innerHTML = "Comprar Ahora";
            boton.style.transform = "scale(1)";

        }, 2000);

    });

}


// TRANSICIÓN ENTRE PÁGINAS
// Aplica un efecto de desvanecimiento
// antes de abrir otra página.


// Selecciona todos los enlaces de la página
document.querySelectorAll("a").forEach(link => {

    // Detecta el clic en cada enlace
    link.addEventListener("click", function(e){

        // Obtiene la dirección del enlace
        const destino = this.getAttribute("href");

        // Verifica que no sea un enlace interno (#)
        if(
            destino &&
            !destino.startsWith("#")
        ){

            // Evita la navegación inmediata
            e.preventDefault();

            // Agrega la clase para iniciar la transición
            document.body.classList.add("fade-out");

            // Espera medio segundo antes de cambiar de página
            setTimeout(() => {

                window.location.href = destino;

            }, 500);

        }

    });

});