const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");



//Si existen los elementos del menú se ejecuta
if (menuBtn && navLinks) {
    const links = navLinks.querySelectorAll("a");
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
}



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

//Nuevamente el if si existe para ejecución

if (contenedorGaleria){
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
}

//Slider Categorias
//Se cambio el nombre del contenedor para no tener un choco con el resto de contenedores
const contenedorCategorias = document.querySelector('.contenedor-categorias');
const btnAnterior = document.querySelector('.categoria-anterior');
const btnSiguiente = document.querySelector('.categoria-siguiente');

//Nos aseguramos que el contenedor mas los botones esten presentes
if (contenedorCategorias && btnAnterior && btnSiguiente){

    let posicionActualCategoria = 0;

    function navegadorCategoria(direction) {
        const tarjetasCategoria = document.querySelectorAll('.tarjeta-categoria');
    
    // Calculamos cuántas tarjetas caben en pantalla (ejemplo: 4 en desktop)
    const itemsPorPantalla = window.innerWidth > 768 ? 4 : 2;
    const totalTarjetas = tarjetasCategoria.length;
    
    // Incrementamos la posición
    posicionActualCategoria += direction;

    // Lógica para el "loop" infinito
    if (posicionActualCategoria < 0) {
        posicionActualCategoria = totalTarjetas - itemsPorPantalla;
    } else if (posicionActualCategoria > totalTarjetas - itemsPorPantalla) {
        posicionActualCategoria = 0;
    }

    
        // Calculamos el desplazamiento basado en el ancho de una tarjeta
        const anchoTarjeta = tarjetasCategoria[0].offsetWidth + 20; // 20 es el gap
        contenedorCategorias.style.transform = `translateX(-${posicionActualCategoria * anchoTarjeta}px)`;
    }

    //Hacemos uso de las variables de los botones declaradas al incio 
    btnAnterior.addEventListener('click', () => navegadorCategoria(-1));
    btnSiguiente.addEventListener('click', () => navegadorCategoria(1));
}


// Base de datos para mostrar los productos
const productosDB= [
    { id: 1, nombre: "huevos", img: "Assets/huevos.webp", categoria: "abarrotes", precio: "45" },
    { id: 2, nombre: "leche", img: "Assets/leche.webp", categoria: "lacteos", precio: "26" },
    { id: 3, nombre: "doritos", img: "Assets/doritos.webp", categoria: "abarrotes", precio: "16" },
    { id: 4, nombre: "carne", img: "Assets/carne.webp", categoria: "carnes", precio: "98" },
    { id: 5, nombre: "salmon", img: "Assets/salmon.webp", categoria: "carnes", precio: "225" },
    { id: 6, nombre: "bimbo", img: "Assets/integral.webp", categoria: "abarrotes", categoria: "abarrotes", precio: "29" },
    { id: 7, nombre: "oreo", img: "Assets/oreo.webp", categoria: "abarrotes", precio: "36" },
    { id: 8, nombre: "cocacola", img: "Assets/coca.webp", categoria: "bebidas", precio: "44" },
    { id: 9, nombre: "cocacolaynaranja", img: "Assets/coca 2.webp", categoria: "bebidas", precio: "35" },
    { id: 10, nombre: "quesocrema", img: "Assets/queso crema.webp", categoria: "lacteos", precio: "30" },
    { id: 11, nombre: "nutella", img: "Assets/nutella.webp", categoria: "abarrotes", precio: "38" },
    { id: 12, nombre: "atun", img: "Assets/atun.webp", categoria: "abarrotes", precio: "12" },
    { id: 13, nombre: "papel", img: "Assets/papel.webp", categoria: "limpieza", precio: "48" },
    { id: 14, nombre: "shampu", img: "Assets/shampu.webp", categoria: "belleza", precio: "33" },
    { id: 15, nombre: "tinte", img: "Assets/tinte.webp", categoria: "belleza", precio: "95" },
    { id: 16, nombre: "tintecafe", img: "Assets/tinte cafe.webp", categoria: "belleza", precio: "67" },
    { id: 17, nombre: "juguete", img: "Assets/juguetes.webp" , categoria: "mascota", precio: "78" },
    { id: 18, nombre: "alimentoperro", img: "Assets/concen.webp", categoria: "mascota", precio: "13" },
    { id: 19, nombre: "sobreperro", img:"Assets/sobre.webp", categoria: "mascota", precio: "5" },
    { id: 20, nombre: "alimentogato", img: "Assets/gatito.webp", categoria: "mascota", precio: "97" },
    // ... agrega todos los productos que quieras
];

const ITEMS_POR_PAGINA = 24;
let paginaActual = 1;
let productosFiltrados = [...productosDB];

const contenedorProductos = document.getElementById('contenedor-productos');
const input = document.getElementById('inputBusqueda');


    if (contenedorProductos){
    // crear tarjetas de productos
    function renderizarProductos(pagina) {
        contenedorProductos.innerHTML = "";
        const inicio = (pagina - 1) * ITEMS_POR_PAGINA;
        const fin = inicio + ITEMS_POR_PAGINA;
        const productosPagina = productosFiltrados.slice(inicio, fin);

        if (productosPagina.length === 0) {
            contenedorProductos.innerHTML = "<p>No existen productos que coincidan con la búsqueda.</p>";
            return;
        }

        productosPagina.forEach(p => {
            contenedorProductos.innerHTML += `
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
 // botones de navegación de páginas de los productos 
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


    // boton de busquea de productos
    document.getElementById('btnBuscar').addEventListener('click', () => {
        const termino = input.value.toLowerCase();
        productosFiltrados = productosDB.filter(p => p.nombre.toLowerCase().includes(termino));
        paginaActual = 1;
        renderizarProductos(1);
    });
    
    renderizarProductos(1);
}

document.getElementById('btnBuscar').addEventListener('click', () => {
    const termino = input.value.toLowerCase();
    productosFiltrados = productosDB.filter(p => p.nombre.toLowerCase().includes(termino));
    paginaActual = 1;
    renderizarProductos(1);
});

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

