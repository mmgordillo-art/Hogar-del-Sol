// ====== Nombre: MELANIE MARIAMNE GORDILLO LOZANO ======//
// ====== Asignatura: Prog. y diseño de aplicaiones ======//

// Este archivo contiene el codigo de Javascript del 
// proyecto Hogar del Sol, que es un desarrollo web
// para una venta de articulos para la decoracion del
// hogar. 

// primero vamos a darle movimiento al carrusel 

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

// Clasificador de productos //

const productosHogardelSol = [
    {
      id: 1,
      nombre: "Jarrones y Floreros decorativos",
      categoria: "Rincones Bonitos",
      image:"img/florerosdec.jpg",
      etiqueta: "Nuevo",
      descripcion: "Jarrones y floreros de diseños naturales que llenan tus espacios de elegancia, calidez y armonía.",
      precio: 310
    },
    {
      id: 2,
      nombre: "Canastas Decorativas",
      categoria: "Rincones Bonitos",
      image:"img/canastasdec.jpg",
      etiqueta: "Favorito",
      descripcion: "Canastas con diseños delicados, ideales para decorar mesas, recibidores y rincones especiales.",
      precio: 280
    },
    {
      id: 3,
      nombre: "Cojines y fundas textiles",
      categoria: "Rincones Bonitos",
      image:"img/cojines.jpg",
      etiqueta: "Nuevo",
      descripcion: "Texturas suaves y tonos cálidos que aportan comodidad y un toque acogedor a tu hogar.",
      precio: 220
    },
    {
      id: 4,
      nombre: "Cuadros Artisticos",
      categoria: "Rincones Bonitos",
      image:"img/Cuadros.png",
      etiqueta: "Especial",
      descripcion: "Arte minimalista y natural para vestir tus paredes y dar personalidad a cada espacio.",
      precio: 349
    },
    {
      id: 5,
      nombre: "PortaVelas Decorativos",
      categoria: "Rincones Bonitos",
      image:"img/portvelas.jpg",
      etiqueta: "Favorito",
      descripcion: "Portavelas de diseños delicados y tonos naturales que crean ambientes cálidos, acogedores y llenos de encanto.",
      precio: 220
    },
    {
      id: 6,
      nombre: "Fruteros y Centros de mesa",
      categoria: "Rincones Bonitos",
      image:"img/frutcentros.jpg",
      etiqueta: "Nuevo",
      descripcion: "Piezas decorativas para vestir tu comedor y cocina con un toque natural y artesanal.",
      precio: 280
    },
    {
      id: 7,
      nombre: "Lamparas de Mesa",
      categoria: "Luz y Calidez",
      image:"img/Lampmexicanas.jpg",
      etiqueta: "Favorito",
      descripcion: "Lámparas de diseño delicado que aportan iluminación cálida a burós, escritorios y salas.",
      precio: 499
    },
    {
      id: 8,
      nombre: "Lamparas Colgantes",
      categoria: "Luz y Calidez",
      image:"img/lampcolgan.jpg",
      etiqueta: "Nuevo",
      descripcion: "Lámparas de fibras naturales, mimbre y madera para crear espacios acogedores y especiales.",
      precio: 699
    },
    {
      id: 9,
      nombre: "Lamparas de Pie",
      categoria: "Luz y Calidez",
      image:"img/lampdepie.jpg",
      etiqueta: "Especial",
      descripcion: "Iluminación elegante para salas y rincones de lectura que necesitan un toque de calidez.",
      precio: 899
    },
    {
      id: 10,
      nombre: "Lamparas Recargables",
      categoria: "Luz y Calidez",
      image:"img/lamprecar.jpg",
      etiqueta: "Nuevo",
      descripcion: "Lámparas portátiles y prácticas para iluminar cualquier rincón de tu hogar sin complicaciones.",
      precio: 399
    },
    {
      id: 11,
      nombre: "Series de Luces LED",
      categoria: "Luz y Calidez",
      image:"img/ledjardin.jpg",
      etiqueta: "Favorito",
      descripcion: "Luces decorativas para habitaciones, terrazas y patios que crean ambientes mágicos y relajantes.",
      precio: 399
    },
    {
      id: 12,
      nombre: "Apliques de Pared",
      categoria: "Luz y Calidez",
      image:"img/apliques.jpg",
      etiqueta: "Especial",
      descripcion: "Apliques de diseño natural y moderno para iluminar pasillos, recámaras y entradas.",
      precio: 499
    },
    {
      id: 13,
      nombre: "Organizadores de Cocina",
      categoria: "Detalles del Hogar",
      image:"img/orgcocina.jpg",
      etiqueta: "Favorito",
      descripcion: "Especieros, porta utensilios y organizadores para mantener tu cocina práctica, limpia y bonita.",
      precio: 249
    },
     {
      id: 14,
      nombre: "Organizadores de Baño",
      categoria: "Detalles del Hogar",
      image:"img/orgbaño.jpg",
      etiqueta: "Nuevo",
      descripcion: "Organizadores para maquillaje, cremas y artículos personales que mantienen tu baño en armonía.",
      precio: 219
    },
     {
      id: 15,
      nombre: "Separadores para Cajones",
      categoria: "Detalles del Hogar",
      image:"img/orgcajon.jpg",
      etiqueta: "Especial",
      descripcion: "Separadores prácticos para acomodar ropa, accesorios y utensilios de manera sencilla.",
      precio: 169
    },
     {
      id: 16,
      nombre: "Cajas y Contenedores",
      categoria: "Detalles del Hogar",
      image:"img/contenedor.jpg",
      etiqueta: "Nuevo",
      descripcion: "Soluciones de almacenamiento para guardar tus objetos y mantener cada espacio organizado.",
      precio: 229
    },
     {
      id: 17,
      nombre: "Frascos para Despensa",
      categoria: "Detalles del Hogar",
      image:"img/frascos.jpg",
      etiqueta: "Favorito",
      descripcion: "Frascos para almacenar arroz, frijoles, semillas, pasta y cereales con orden y estilo.",
      precio: 199
    },
     {
      id: 18,
      nombre: "Organizadores de Entrada",
      categoria: "Detalles del Hogar",
      image:"img/orgentrada.jpg",
      etiqueta: "Especial",
      descripcion: "Accesorios para organizar llaves, carteras y correspondencia en la entrada de tu hogar.",
      precio: 399
    },

  ];

  // Filtro para los productos 

  const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";

try {
  const carritoGuardado = localStorage.getItem("hogar-del-sol-carrito");
  if (carritoGuardado) {
    carrito = JSON.parse(carritoGuardado);
  }
} catch (error) {
  carrito = [];
}

function guardarCarrito() {
  localStorage.setItem("hogar-del-sol-carrito", JSON.stringify(carrito));
}


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? productosHogardelSol
      : productosHogardelSol.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/remolacha_hamburger.jpg";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = productosHogardelSol.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/remolacha_hamburger.jpg",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  guardarCarrito();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
  guardarCarrito();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
  guardarCarrito();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    guardarCarrito();
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }

    const total = carrito.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );

    const compra = {
      id: `HS-${Date.now()}`,
      fecha: new Date().toISOString(),
      productos: carrito.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        precio: item.precio,
        cantidad: item.cantidad,
        subtotal: item.precio * item.cantidad
      })),
      total
    };

    let compras = [];
    try {
      compras = JSON.parse(localStorage.getItem("hogar-del-sol-compras")) || [];
    } catch (error) {
      compras = [];
    }

    compras.push(compra);
    localStorage.setItem("hogar-del-sol-compras", JSON.stringify(compras));

    alert(`¡Gracias por tu compra! Registro ${compra.id}. Total: $${total} MXN`);
    carrito = [];
    guardarCarrito();
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo y carrito al cargar la página
renderizarProductos(categoriaActual);
actualizarCarritoUI();

// Comportamiento del menú móvil
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.getElementById("menu-principal");

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileNav.hidden = !isOpen;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}