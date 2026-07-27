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

// Agregué más producto para que hayna como mínimo 3 productos por categoría
// Base de datos para mostrar los productos
const productosDB= [
    { id: 1, nombre: "huevos", img: "Assets/huevos.webp", categoria: "Abarrotes", precio: "45" },
    { id: 2, nombre: "leche", img: "Assets/leche.webp", categoria: "Lacteos", precio: "26" },
    { id: 3, nombre: "doritos", img: "Assets/doritos.webp", categoria: "Abarrotes", precio: "16" },
    { id: 4, nombre: "carne", img: "Assets/carne.webp", categoria: "Carnes", precio: "98" },
    { id: 5, nombre: "salmón", img: "Assets/salmon.webp", categoria: "Carnes", precio: "225" },
    { id: 6, nombre: "bimbo", img: "Assets/integral.webp", categoria: "Abarrotes", precio: "29" },
    { id: 7, nombre: "oreo", img: "Assets/oreo.webp", categoria: "Abarrotes", precio: "36" },
    { id: 8, nombre: "coca-cola", img: "Assets/coca.webp", categoria: "Bebidas", precio: "44" },
    { id: 9, nombre: "coca-cola y fanta naranja", img: "Assets/coca 2.webp", categoria: "Bebidas", precio: "35" },
    { id: 10, nombre: "quesocrema", img: "Assets/queso crema.webp", categoria: "Lacteos", precio: "30" },
    { id: 11, nombre: "nutella", img: "Assets/nutella.webp", categoria: "Abarrotes", precio: "38" },
    { id: 12, nombre: "atún", img: "Assets/atun.webp", categoria: "Abarrotes", precio: "12" },
    { id: 13, nombre: "papel", img: "Assets/papel.webp", categoria: "Limpieza", precio: "48" },
    { id: 14, nombre: "shampú", img: "Assets/shampu.webp", categoria: "Belleza", precio: "33" },
    { id: 15, nombre: "tinte negro", img: "Assets/tinte.webp", categoria: "Belleza", precio: "95" },
    { id: 16, nombre: "tinte café", img: "Assets/tinte cafe.webp", categoria: "Belleza", precio: "67" },
    { id: 17, nombre: "juguete de perro", img: "Assets/juguetes.webp" , categoria: "Mascotas", precio: "78" },
    { id: 18, nombre: "alimento de perro", img: "Assets/concen.webp", categoria: "Mascotas", precio: "13" },
    { id: 19, nombre: "sobre de alimento para perro", img:"Assets/sobre.webp", categoria: "Mascotas", precio: "5" },
    { id: 20, nombre: "alimento de gato", img: "Assets/gatito.webp", categoria: "Mascotas", precio: "97" },
    { id: 21, nombre: "paquetón de cerveza gallo", img: "Assets/gallo.webp", categoria: "Bebidas", precio: "185" },
    { id: 22, nombre: "yogurt griego", img: "Assets/yogurt.webp", categoria: "Lacteos", precio: "15" },
    { id: 23, nombre: "pollo", img: "Assets/pollo.webp", categoria: "Carnes", precio: "33" },
    { id: 24, nombre: "blanqueador de manchas", img: "Assets/quitamanchas.webp", categoria: "Limpieza", precio: "64" },
    { id: 25, nombre: "limpiador multiusos", img: "Assets/limpiador.webp", categoria: "Limpieza", precio: "38" },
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
            contenedor.innerHTML = "<p>No existen productos que coincidan con la búsqueda.</p>";
            return;
        }



       productosPagina.forEach(p => {
            contenedorProductos.innerHTML += `
                <div class="tarjeta">
                    <h3>${p.nombre}</h3>
                    <img src="${p.img}">
                    <p>Q. ${p.precio}</p>
                    <div class="botones-accion">
                        <!-- Solo agrega, no abre el modal -->
                        <button class="btn-accion" onclick="agregarAlCarrito(${p.id}, false)">
                            <i class='fas fa-cart-plus'></i>
                        </button>
                        <button class="btn-accion"><i class='far fa-heart'></i></button>
                        <!-- Agrega Y abre el modal -->
                        <button class="btn-comprar" onclick="agregarAlCarrito(${p.id}, true)">
                            Comprar
                        </button>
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

// Tarjeta modal para el contacto
const modal = document.getElementById("modalContacto");
const btnCerrar = document.querySelector(".cerrar-modal");

const iconosContacto = document.querySelectorAll("#correo"); 

iconosContacto.forEach(icono => {
    icono.addEventListener("click", (e) => {
        // Solo abrir si es el icono de correo/contacto
        modal.style.display = "block";
    });
});

btnCerrar.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; }

//Envio del formulario, push correo electrónico
const $form = document.querySelector("#formulario")
if ($form){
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

}

//Area de suscripción 
const formSus = document.getElementById('formSuscripcion');
formSus.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('emailSus').value;
    window.location.href = `mailto:ceduelvalleant@gmail.com?subject=Suscripcion&body=Deseo suscribirme con el correo: ${email}`;
});


//Buscador principal (barra de menú)
const buscarBtn = document.getElementById('buscarBtn');
const inputBusquedaHeader = document.querySelector('.contenedor-busqueda input');

buscarBtn.addEventListener('click', () => {
    const termino = inputBusquedaHeader.value.toLowerCase();
    //Filtra productos por cualquier coincidencia
    productosFiltrados = productosDB.filter(p => 
        p.nombre.toLowerCase().includes(termino) || 
        p.categoria.toLowerCase().includes(termino)
    );
    renderizarProductos(1); //Renderiza los resultados encontrados
});


//Visualización del carrito
const iconoCarrito = document.getElementById('iconoCarrito');
const modalCarrito = document.getElementById('modalCarrito');

// Abrir/Cerrar al hacer clic en el icono
iconoCarrito.addEventListener('click', (e) => {
    e.preventDefault();
    modalCarrito.style.display = modalCarrito.style.display === 'block' ? 'none' : 'block';
    actualizarVistaCarrito();
});

function actualizarVistaCarrito() {
    const lista = document.getElementById('lista-carrito');
    const totalSpan = document.getElementById('total-carrito');
    lista.innerHTML = "";
    
    if (carrito.length === 0) {
        lista.innerHTML = "<p>Carrito vacío</p>";
        totalSpan.innerText = "0";
    } else {
        let total = 0;
        carrito.forEach(item => {
            total += (item.precio * item.cantidad);
            lista.innerHTML += `<p>${item.nombre} x${item.cantidad} - Q.${item.precio * item.cantidad}</p>`;
        });
        totalSpan.innerText = total;
    }
}

//Agregar al carrito 
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function agregarAlCarrito(id) {
    const producto = productosDB.find(p => p.id === id);
    if (!producto) return; // Validación de seguridad

    const itemExistente = carrito.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        //Convierte el precio a número para las sumas
        carrito.push({ ...producto, cantidad: 1, precio: parseFloat(producto.precio) });
    }
    
    // Guardar y actualizar el modal si está abierto
    localStorage.setItem('carrito', JSON.stringify(carrito));
    alert(`${producto.nombre} agregado al carrito`);
    
    // Si el modal está visible, actualizarlo automáticamente
    if (typeof actualizarVistaCarrito === 'function') {
        actualizarVistaCarrito();
    }
}
