// VARIABLES Y SELECTORES DEL DOM
const contenedorProductos = document.getElementById('contenedor-productos');
const tablaCarrito = document.getElementById('lista-carrito');
const totalElemento = document.getElementById('total-carrito');
const botonVaciar = document.getElementById('vaciar-carrito');
const botonComprar = document.getElementById('finalizar-compra');
const contadorCarrito = document.getElementById('contador-carrito');

// Inicializo el carrito (recupero de LocalStorage o array vacío)
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// CONSUMO DE API CON FETCH (SINTAXIS DE PROMESAS)

function cargarProductos() {
    // Petición al archivo JSON local (simulando API)
    fetch('./productos.json')
        .then(function(respuesta) {
            //Recibo la respuesta y la convierto a objeto JS
            return respuesta.json();
        })
        .then(function(productos) {
            //renderizo
            renderizarProductos(productos);
        })
        .catch(function(error) {
            console.error("Error al cargar los productos: " + error);
        });
}

// 3. RENDERIZADO DINÁMICO (MANIPULACIÓN DEL DOM)

function renderizarProductos(listaProductos) {
    contenedorProductos.innerHTML = ''; // Limpio el contenedor

    listaProductos.forEach(function(producto) {
        
        // Creo el elemento artículo
        const articulo = document.createElement('article');
        articulo.classList.add('producto-card');
        
        // Si tiene oferta, agrego clase extra
        if (producto.oferta) {
            articulo.classList.add('producto-card--oferta');
        }

        let contenidoHTML = '<img src="' + producto.imagen + '" alt="' + producto.nombre + '">';
        contenidoHTML += '<h4 class="producto-card__titulo">' + producto.nombre + '</h4>';
        contenidoHTML += '<p class="producto-card__descripcion">' + producto.descripcion + '</p>';
        
        // Precio
        contenidoHTML += '<p class="producto-card__precio">';
        if (producto.oferta) {
            contenidoHTML += '<s>$' + producto.precioAnterior + '</s> ';
        }
        contenidoHTML += '<strong>$' + producto.precio + '</strong></p>';
        
        contenidoHTML += '<button class="producto-card__boton" id="btn-' + producto.id + '">';
        contenidoHTML += '<i class="fas fa-shopping-cart"></i> Agregar</button>';

        // Inserto el HTML en el artículo
        articulo.innerHTML = contenidoHTML;
        
        // Agrego el artículo al contenedor principal
        contenedorProductos.appendChild(articulo);

        // Agrego el evento CLICK al botón
        const boton = document.getElementById('btn-' + producto.id);
        boton.addEventListener('click', function() {
            agregarAlCarrito(producto);
        });
    });
}

//CARRITO

function agregarAlCarrito(producto) {
    carrito.push(producto);
    actualizarCarrito();
    console.log("Producto agregado al carrito: " + producto.nombre);
}

function actualizarCarrito() {
    tablaCarrito.innerHTML = '';

    // Renderizado de la tabla del carrito
    carrito.forEach(function(prod) {
        const fila = document.createElement('tr');
        fila.innerHTML = '<td>' + prod.nombre + '</td><td>$' + prod.precio + '</td>';
        tablaCarrito.appendChild(fila);
    });

    // Cálculo del total
    let total = 0;
    for (let i = 0; i < carrito.length; i++) {
        total += carrito[i].precio;
    }
    
    totalElemento.innerText = '$' + total;

    // Actualizo el contador que se ve
    if (contadorCarrito) {
        contadorCarrito.innerText = carrito.length;
    }

    // LOCAL STORAGE
    localStorage.setItem('carrito', JSON.stringify(carrito));
}
// Botón Vaciar
if (botonVaciar) {
    botonVaciar.addEventListener('click', function() {
        carrito = [];
        actualizarCarrito();
        localStorage.removeItem('carrito');
    });
}

// Botón Comprar
if (botonComprar) {
    botonComprar.addEventListener('click', function() {
        if (carrito.length === 0) {
            alert("Tu carrito está vacío.");
        } else {
            alert("¡Gracias por tu compra!");
            carrito = [];
            actualizarCarrito();
            localStorage.removeItem('carrito');
        }
    });
}

// Inicialización
cargarProductos();
actualizarCarrito();