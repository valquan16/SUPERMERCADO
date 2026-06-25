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

//Auto-play para el cambia de imagen cada 4 segundos
setInterval(() => {
    navegadorGaleria(1);
}, 4000);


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


// Base de datos para mostrar los productos
const productosDB= [
    { id: 1, nombre: "huevos", img: "Assets/huevos.webp", precio: "45" },
    { id: 2, nombre: "leche", img: "Assets/leche.webp", precio: "26" },
    { id: 3, nombre: "doritos", img: "Assets/doritos.webp", precio: "16" },
    { id: 4, nombre: "carne", img: "Assets/carne.webp", precio: "98" },
    { id: 5, nombre: "salmon", img: "Assets/salmon.webp", precio: "225" },
    { id: 6, nombre: "bimbo", img: "Assets/integral.webp", precio: "29" },
    { id: 7, nombre: "oreo", img: "Assets/oreo.webp", precio: "36" },
    { id: 8, nombre: "cocacola", img: "Assets/coca.webp", precio: "44" },
    { id: 9, nombre: "cocacolaynaranja", img: "Assets/coca 2.webp", precio: "35" },
    { id: 10, nombre: "quesocrema", img: "Assets/queso crema.webp", precio: "30" },
    { id: 11, nombre: "nutella", img: "Assets/nutella.webp", precio: "38" },
    { id: 12, nombre: "atun", img: "Assets/atun.webp", precio: "12" },
    { id: 13, nombre: "papel", img: "Assets/papel.webp", precio: "48" },
    { id: 14, nombre: "shampu", img: "Assets/shampu.webp", precio: "33" },
    { id: 15, nombre: "tinte", img: "Assets/tinte.webp", precio: "95" },
    { id: 16, nombre: "tintecafe", img: "Assets/tinte cafe.webp", precio: "67" },
    { id: 17, nombre: "juguete", img: "Assets/juguetes.webp" , precio: "78" },
    { id: 18, nombre: "alimentoperro", img: "Assets/concen.webp", precio: "13" },
    { id: 19, nombre: "sobreperro", img:"Assets/sobre.webp", precio: "5" },
    { id: 20, nombre: "alimentogato", img: "Assets/gatito.webp", precio: "97" },
    // ... agrega todos los productos que quieras
];

const ITEMS_POR_PAGINA = 24;
let paginaActual = 1;
let productosFiltrados = [...productosDB];

const contenedor = document.getElementById('contenedor-productos');
const input = document.getElementById('inputBusqueda');

function renderizarProductos(pagina) {
    contenedor.innerHTML = "";
    const inicio = (pagina - 1) * ITEMS_POR_PAGINA;
    const fin = inicio + ITEMS_POR_PAGINA;
    const productosPagina = productosFiltrados.slice(inicio, fin);

    if (productosPagina.length === 0) {
        contenedor.innerHTML = "<p>No existen productos que coincidan con la búsqueda.</p>";
        return;
    }

    productosPagina.forEach(p => {
        contenedor.innerHTML += `
            <div class="tarjeta">
                <h3>${p.nombre}</h3>
                <img src=${p.img}>
                <p>Q. ${p.precio}</p>
                <div class="botones-accion">
                    <button class="btn-accion"><i class='fas fa-cart-plus'></i></button>
                    <button class="btn-accion"><i class='far fa-heart'></i></button>
                    <button class="btn-comprar">Comprar</button>
                </div>
            </div>
        `;
    });
    renderizarBotones();
}

function renderizarBotones() {
    const paginacion = document.getElementById('paginacion-numeros');
    paginacion.innerHTML = "";
    const totalPaginas = Math.ceil(productosFiltrados.length / ITEMS_POR_PAGINA);

    for (let i = 1; i <= totalPaginas; i++) {
        const btn = document.createElement('button');
        btn.innerText = i;
        if (i === paginaActual) btn.className = 'btn-activo';
        btn.onclick = () => { paginaActual = i; renderizarProductos(i); };
        paginacion.appendChild(btn);
    }
}

document.getElementById('btnBuscar').addEventListener('click', () => {
    const termino = input.value.toLowerCase();
    productosFiltrados = productosDB.filter(p => p.nombre.toLowerCase().includes(termino));
    paginaActual = 1;
    renderizarProductos(1);
});

renderizarProductos(1);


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
    "carne": {
        titulo: "Filetes de Carne",
        descripcion: "Filetes de carnes rojas - 1.3L - Q98"
    },
    "salmon": {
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
    "cocacola": {
        titulo:"Pack 8 Coca Cola en Lata",
        descripcion: "Pack de Coca Colas - 9oz c/u - Q44"
    },
    "cocaynaranja": {
        titulo: "Pack de 2 aguas",
        descripcion: "1 Coca Cola + 1 Fanta Naranja - 2L c/u - Q35"
    },
    "quesocrema": {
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
    "papel": {
        titulo: "Papel Rosal",
        descripcion: "Papel higuiénico triple hoja  - Q48"
    },
    "shampu": {
        titulo: "Shampu Head & Shoelder",
        descripcion: "Shapu sedoso 2 en 1 - 1lt - Q33"
    }, 
    "tinte": {
        titulo: "Tinte Palette",
        descripcion: "Tinte de cabello color rubio - Q95" 
    }, 
    "tintecafe": {
        titulo:"Tinte Palette",
        descripcion: "Tinte de cabello color chocolate orcuro - Q95"
    },
    "juguete": {
        titulo: "Juguete para mascotas",
        descripcion: "Juguete para perros con sonido - Q67"
    },
    "alimentoperro": {
        titulo: "Concentrado Dog Chow",
        descripcion: "Concentrado 100% natural vegano - 2kg - Q78"
    }, 
    "sobreperro": {
        titulo: "Sobre Pedigee",
        descripcion: "Sobre de alimento perruno con trozos grandes de carne - 100gr - Q5" 
    }, 
    "alimentogato": {
        titulo:"Concentrado Cat Chow",
        descripcion: "Concentrado 95% pescado - 1.5kg - Q97"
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
