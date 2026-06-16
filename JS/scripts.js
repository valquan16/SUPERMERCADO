const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const links = navLinks.querySelectorAll("a")


//Menú desplegable para responsive
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    if(navLinks.classList.contains("active")){
        menuBtn.innerHTML= "✕";
        menuBtn.setAttribute("aria-expanded", "true")
    } else{
        menuBtn.innerHTML= "☰"
        menuBtn.setAttribute("aria-expanded", "false")

    }
});

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.innerHTML = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    })
})

//Envio del formulario, push correo electrónico
const $form = document.querySelector("#formulario")
const $buttonMailto = document.querySelector("#envioCorreo")
$form.addEventListener("submit", handleSubmit)

function handleSubmit(event){
    event.preventDefault()
    const form = new FormData(this)
    console.log(form.get("nombre"))
    console.log(form.get("correo"))
    console.log(form.get("tel"))
    console.log(form.get("mensaje"))

    $buttonMailto.setAttribute("href", `mailto:ceduelvalleant@gmail.com?subject=${form.get("nombre")}${form.get("correo")}&body=${form.get("mensaje")}`)
    $buttonMailto.click()
}



//Slider Galeria

const contenedorGaleria = document.querySelector('.contenedor-galeria');
const imagenes = document.querySelectorAll('.item-galeria');
const indicadores = document.getElementById('indicadores');

//Crear puntos dinámicamente
imagenes.forEach((_, index) => {
    const div = document.createElement('div');
    div.classList.add('punto');
    if (index === 0) div.classList.add('activo');
    div.addEventListener('click', () => moverAImagen(index));
    indicadores.appendChild(div);
});

function actualizarIndicadores() {
    document.querySelectorAll('.punto').forEach((p, i) => {
        p.classList.toggle('activo', i === posicionActualGaleria);
    });
}

let posicionActualGaleria = 0;

document.querySelector('.boton-anterior').addEventListener('click', () => {
    navegadorGaleria(-1);
});

document.querySelector('.boton-siguiente').addEventListener('click', () => {
    navegadorGaleria(1);
});

function navegadorGaleria(direction) {
    const totalImages = imagenes.length;
    posicionActualGaleria = (posicionActualGaleria + direction + totalImages) % totalImages;
    contenedorGaleria.style.transform = `translateX(-${posicionActualGaleria * 100}%)`;
    actualizarIndicadores();
}

function moverAImagen(index) {
    posicionActualGaleria = index;
    contenedorGaleria.style.transform = `translateX(-${posicionActualGaleria * 100}%)`;
    actualizarIndicadores();
}


//Slider Categorias
let posicionActualCategoria = 0;

function navegadorCategoria(direction) {
    const contenedor = document.querySelector('.contenedor-categorias');
    const tarjetas = document.querySelectorAll('.tarjeta-categoria');
    
    // Calculamos cuántas tarjetas caben en pantalla (ejemplo: 4 en desktop)
    const itemsPorPantalla = window.innerWidth > 768 ? 4 : 2;
    const totalTarjetas = tarjetas.length;
    
    // Incrementamos la posición
    posicionActualCategoria += direction;

    // Lógica para el "loop" infinito
    if (posicionActualCategoria < 0) {
        posicionActualCategoria = totalTarjetas - itemsPorPantalla;
    } else if (posicionActualCategoria > totalTarjetas - itemsPorPantalla) {
        posicionActualCategoria = 0;
    }

    // Calculamos el desplazamiento basado en el ancho de una tarjeta
    const anchoTarjeta = tarjetas[0].offsetWidth + 20; // 20 es el gap
    contenedor.style.transform = `translateX(-${posicionActualCategoria * anchoTarjeta}px)`;
}

document.querySelector('.categoria-anterior').addEventListener('click', () => navegadorCategoria(-1));
document.querySelector('.categoria-siguiente').addEventListener('click', () => navegadorCategoria(1));

//Envio del formulario, push correo electrónico
const $form = document.querySelector("#formulario")
const $buttonMailto = document.querySelector("#envioCorreo")
$form.addEventListener("submit", handleSubmit)

function handleSubmit(event){
    event.preventDefault()
    const form = new FormData(this)
    console.log(form.get("nombre"))
    console.log(form.get("correo"))
    console.log(form.get("tel"))
    console.log(form.get("mensaje"))

    $buttonMailto.setAttribute("href", `mailto:ceduelvalleant@gmail.com?subject=${form.get("nombre")}${form.get("correo")}&body=${form.get("mensaje")}`)
    $buttonMailto.click()
}


//Ventana emergente
const tarjetas = document.querySelectorAll(".tarjeta");
const modo = document.getElementById("modoTarjeta");
const modoImg = document.getElementById("modoImg");
const modoTitulo = document.getElementById("modoTitulo");
const modoDescripcion = document.getElementById("modoDescripcion");
const cerrarModo = document.getElementById("cerrarModo");

//Información para las tarjetas
const infoHobbies = {
    "huevos": {
        titulo: "Cartón de Huevos",
        descripcion: "Carton de huevos criollos cafes - Q45"
    },
    "leche": {
        titulo: "Leche",
        descripcion: "1L de leche deslactosada - deslactomy - Q26"
    },
    "doritos": {
        titulo: "Doritos de Barbacoa",
        descripcion: "Doritos barbacoa - 145g - Q16"
    },
    "Carne": {
        titulo: "Filetes de Carne",
        descripcion: "Filetes de carnes rojas - 1.3L - Q98"
    },
    "Salmón": {
        titulo: "Filetes de Salmón",
        descripcion: "filetes de salmón Gourma - 563ml - Q225"
    },
    "bimbo": {
        titulo: "Pan Integral Bimbo",
        descripcion: "Pan Bimbo Integral - 510g - Q29"
    }, 
    "oreo": {
        titulo: "Galletas Oreo",
        descripcion: "Paquete de oreo - 603gr/und. - Q36" 
    }, 
    "Coca Cola": {
        titulo:"Pack 8 Coca Cola en Lata",
        descripcion: "Pack de Coca Colas - 9oz c/u - Q44"
    },
    "Coca Cola + Fanta Naranja": {
        titulo: "Pack de 2 aguas",
        descripcion: "1 Coca Cola + 1 Fanta Naranja - 2L c/u - Q35"
    },
    "Queso Crema": {
        titulo: "Queso Crema 2 Pinos",
        descripcion: "Queso crema deslactosado - 2Lt - Q30"
    },
    "nutella": {
        titulo: "Nutella",
        descripcion: "Crema de Avellanas Con Cacao - 200g - Q38"
    },
    "atun": {
        titulo: "Atun Calvo",
        descripcion: "Atun en agua con trozos grandes - 142g - Q12"
    },
    "Papel": {
        titulo: "Papel Rosal",
        descripcion: "Papel higuiénico triple hoja  - Q48"
    },
    "Shampu": {
        titulo: "Shampu Head & Shoelder",
        descripcion: "Shapu sedoso 2 en 1 - 1lt - Q33"
    }, 
    "Tinte": {
        titulo: "Tinte Palette",
        descripcion: "Tinte de cabello color rubio - Q95" 
    }, 
    "Tinte Café": {
        titulo:"Tinte Palette",
        descripcion: "Tinte de cabello color chocolate orcuro - Q95"
    },
    "Juguete": {
        titulo: "Juguete para mascotas",
        descripcion: "Juguete para perros con sonido - Q67"
    },
    "Alimento de perro": {
        titulo: "Concentrado Dog Chow",
        descripcion: "Concentrado 100% natural vegano - 2kg - Q78"
    }, 
    "Sobre de alimento de perro": {
        titulo: "Sobre Pedigee",
        descripcion: "Sobre de alimento perruno con trozos grandes de carne - 100gr - Q5" 
    }, 
    "Alimento de Gato ": {
        titulo:"Concentrado Cat Chow",
        descripcion: "Concentrado 95% pescado - 1.5kg - Q975 "
    }
    
    
};

//Asignar el evento clic a cada tarjeta
tarjetas.forEach(tarjeta => {
    tarjeta.addEventListener("click", () => {
        const img = tarjeta.querySelector("img");
        const altText = img.getAttribute("alt").toLowerCase();

        if (infoHobbies[altText]) {
            modoImg.src = img.src;
            modoTitulo.textContent = infoHobbies[altText].titulo;
            modoDescripcion.textContent = infoHobbies[altText].descripcion;
            
            modo.classList.add("show");
            document.body.style.overflow = "hidden"; //Deshabilita el scroll del fondo
        }
    });
});

//Cerrar la ventana 
cerrarModo.addEventListener("click", () => {
    modo.classList.remove("show");
    document.body.style.overflow = "auto"; //Habilita el scroll nuevamente
});

//Cerrar si el usuario hace clic afuera de la caja del contenido
window.addEventListener("click", (event) => {
    if (event.target === modo) {
        modo.classList.remove("show");
        document.body.style.overflow = "auto";
    }
});
