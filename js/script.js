
document.addEventListener("DOMContentLoaded", function () {

    // Datos de nuestras consolas
    const productos = {
        "ps5": {
            nombre: "PlayStation 5",
            marca: "Sony",
            precio: 549.99,
            imagen: "../imagenes/ps5.jpg",
            descripcion: "Disfruta de una nueva generación de videojuegos con PlayStation 5."
        },

        "xbox-series-x": {
            nombre: "Xbox Series X",
            marca: "Microsoft",
            precio: 499.99,
            imagen: "../imagenes/xbox-series-x.jpg",
            descripcion: "Una consola potente para disfrutar de tus juegos favoritos."
        },

        "switch-oled": {
            nombre: "Nintendo Switch OLED",
            marca: "Nintendo",
            precio: 349.99,
            imagen: "../imagenes/nintendo-switch.jpg",
            descripcion: "Una consola híbrida que puedes utilizar en casa o llevar contigo."
        },

        "ps4": {
            nombre: "PlayStation 4",
            marca: "Sony",
            precio: 249.99,
            imagen: "../imagenes/ps4.jpg",
            descripcion: "Una consola de Sony con un amplio catálogo de videojuegos."
        },

        "xbox360": {
            nombre: "Xbox 360",
            marca: "Microsoft",
            precio: 129.99,
            imagen: "../imagenes/xbox360.jpg",
            descripcion: "Una consola clásica de Microsoft para disfrutar de grandes juegos."
        },

        "ps2": {
            nombre: "PlayStation 2",
            marca: "Sony",
            precio: 99.99,
            imagen: "../imagenes/ps2.jpg",
            descripcion: "Una de las consolas más populares de la historia."
        }
    };

    // Obtener el identificador de la URL
    const parametros = new URLSearchParams(
        window.location.search
    );

    const id = parametros.get("id");

    // Buscar el producto correspondiente
    const producto = productos[id];

    // Página de detalles
    if (document.getElementById("nombre-producto")) {

        if (producto) {

            document.getElementById("nombre-producto")
                .textContent = producto.nombre;

            document.getElementById("marca-producto")
                .textContent = "Marca: " + producto.marca;

            document.getElementById("precio-producto")
                .textContent = producto.precio.toLocaleString(
                    "es-ES",
                    {
                        style: "currency",
                        currency: "EUR"
                    }
                );

            document.getElementById("imagen-producto")
                .src = producto.imagen;

            document.getElementById("imagen-producto")
                .alt = producto.nombre;

            document.getElementById("descripcion-producto")
                .textContent = producto.descripcion;

        } else {

            document.getElementById("nombre-producto")
                .textContent = "Producto no encontrado";

        }

    }


    // ==============================
    // FILTROS DEL CATÁLOGO
    // ==============================

    const catalogo = document.querySelector(".catalogo");

    if (catalogo) {

        const tarjetas = catalogo.querySelectorAll(".producto");

        const filtroNombre = document.getElementById("nombre");
        const filtroMarca = document.getElementById("marca");
        const filtroGeneracion = document.getElementById("generacion");
        const filtroTipo = document.getElementById("tipo");

        const precioMin = document.getElementById("precio-min");
        const precioMax = document.getElementById("precio-max");

        // Mensaje cuando no hay productos
        const mensajeVacio = document.createElement("p");

        mensajeVacio.textContent =
            "No se han encontrado consolas con esos filtros.";

        mensajeVacio.className = "sin-resultados";
        mensajeVacio.style.display = "none";

        catalogo.appendChild(mensajeVacio);

        // Función para aplicar los filtros
        function aplicarFiltros() {

            const nombre = filtroNombre.value
                .trim()
                .toLowerCase();

            const marca = filtroMarca.value;
            const generacion = filtroGeneracion.value;
            const tipo = filtroTipo.value;

            const minimo = precioMin.value === ""
                ? 0
                : Number(precioMin.value);

            const maximo = precioMax.value === ""
                ? Infinity
                : Number(precioMax.value);

            let productosVisibles = 0;

            tarjetas.forEach(function (tarjeta) {

                const nombreProducto =
                    tarjeta.dataset.nombre.toLowerCase();

                const marcaProducto =
                    tarjeta.dataset.marca;

                const generacionProducto =
                    tarjeta.dataset.generacion;

                const tipoProducto =
                    tarjeta.dataset.tipo;

                const precioProducto =
                    Number(tarjeta.dataset.precio);

                const coincideNombre =
                    nombreProducto.includes(nombre);

                const coincideMarca =
                    marca === "" || marcaProducto === marca;

                const coincideGeneracion =
                    generacion === "" ||
                    generacionProducto === generacion;

                const coincideTipo =
                    tipo === "" || tipoProducto === tipo;

                const coincidePrecio =
                    precioProducto >= minimo &&
                    precioProducto <= maximo;

                const mostrar =
                    coincideNombre &&
                    coincideMarca &&
                    coincideGeneracion &&
                    coincideTipo &&
                    coincidePrecio;

                tarjeta.style.display = mostrar ? "" : "none";

                if (mostrar) {
                    productosVisibles++;
                }

            });

            mensajeVacio.style.display =
                productosVisibles === 0 ? "block" : "none";
        }

        // Aplicar filtros al escribir o cambiar opciones
        filtroNombre.addEventListener(
            "input",
            aplicarFiltros
        );

        filtroMarca.addEventListener(
            "change",
            aplicarFiltros
        );

        filtroGeneracion.addEventListener(
            "change",
            aplicarFiltros
        );

        filtroTipo.addEventListener(
            "change",
            aplicarFiltros
        );

        precioMin.addEventListener(
            "input",
            aplicarFiltros
        );

        precioMax.addEventListener(
            "input",
            aplicarFiltros
        );

        // ==============================
        // BUSCADOR GLOBAL
        // ==============================

        const parametrosBusqueda =
            new URLSearchParams(window.location.search);

        const busquedaInicial =
            parametrosBusqueda.get("buscar");

        // Si venimos desde el buscador del header
        if (busquedaInicial !== null) {

            filtroNombre.value = busquedaInicial;

            // Aplicar automáticamente la búsqueda
            aplicarFiltros();

        }


    }


    // ==================================
    // CARRITO DE CONSOLEX
    // ==================================

    const claveCarrito = "carritoConsoleX";

    // Obtener el carrito guardado
    function obtenerCarrito() {

        const carritoGuardado =
            localStorage.getItem(claveCarrito);

        return carritoGuardado
            ? JSON.parse(carritoGuardado)
            : [];
    }

    // Guardar el carrito
    function guardarCarrito(carrito) {

        localStorage.setItem(
            claveCarrito,
            JSON.stringify(carrito)
        );
    }

    // Añadir un producto
    function agregarAlCarrito(idProducto) {

        const productoSeleccionado =
            productos[idProducto];

        if (!productoSeleccionado) {
            return;
        }

        const carrito = obtenerCarrito();

        const productoExistente = carrito.find(
            function (item) {
                return item.id === idProducto;
            }
        );

        if (productoExistente) {

            productoExistente.cantidad++;

        } else {

            carrito.push({
                id: idProducto,
                nombre: productoSeleccionado.nombre,
                marca: productoSeleccionado.marca,
                precio: productoSeleccionado.precio,
                imagen: productoSeleccionado.imagen,
                cantidad: 1
            });

        }

        guardarCarrito(carrito);

        renderizarCarrito();
    }

    // Formatear precios en euros
    function formatoPrecio(precio) {

        return precio.toLocaleString("es-ES", {
            style: "currency",
            currency: "EUR"
        });
    }

    // Mostrar los productos del carrito
    function renderizarCarrito() {

        const listaCarrito =
            document.getElementById("lista-carrito");

        // Si no estamos en carrito.html,
        // no hay nada que dibujar
        if (!listaCarrito) {
            return;
        }

        const carrito = obtenerCarrito();

        listaCarrito.innerHTML = "";

        let subtotal = 0;

        if (carrito.length === 0) {

            listaCarrito.innerHTML = `
                <p class="carrito-vacio">
                    Tu carrito está vacío.
                </p>

                <a href="catalogo.html"
                   class="enlace-catalogo">
                    Ir al catálogo
                </a>
            `;

        }

        carrito.forEach(function (producto) {

            const precioProducto =
                producto.precio * producto.cantidad;

            subtotal += precioProducto;

            const tarjeta = document.createElement("div");

            tarjeta.className = "producto-carrito";

            tarjeta.innerHTML = `
                <img src="${producto.imagen}"
                     alt="${producto.nombre}">

                <div class="informacion-producto">
                    <h3>${producto.nombre}</h3>
                    <p>${formatoPrecio(producto.precio)}</p>
                </div>

                <div class="cantidad">

                    <button type="button"
                            data-accion="restar"
                            data-id="${producto.id}">
                        -
                    </button>

                    <span>${producto.cantidad}</span>

                    <button type="button"
                            data-accion="sumar"
                            data-id="${producto.id}">
                        +
                    </button>

                </div>

                <button type="button"
                        class="eliminar-producto"
                        data-accion="eliminar"
                        data-id="${producto.id}">
                    Eliminar
                </button>
            `;

            listaCarrito.appendChild(tarjeta);

        });

        // Calcular envío
        const envio = subtotal === 0
            ? 0
            : subtotal >= 100
                ? 0
                : 4.99;

        const total = subtotal + envio;

        // Actualizar importes
        document.getElementById("subtotal-carrito")
            .textContent = formatoPrecio(subtotal);

        document.getElementById("envio-carrito")
            .textContent = envio === 0 && subtotal > 0
                ? "Gratis"
                : formatoPrecio(envio);

        document.getElementById("total-carrito")
            .textContent = formatoPrecio(total);
    }

    // Botones de añadir al carrito del catálogo
    document.querySelectorAll(".btn-carrito")
        .forEach(function (boton) {

            boton.addEventListener("click", function () {

                const idProducto =
                    boton.dataset.id;

                agregarAlCarrito(idProducto);

                const textoOriginal =
                    boton.textContent;

                boton.textContent = "Añadido ✓";

                setTimeout(function () {
                    boton.textContent = textoOriginal;
                }, 1200);

            });

        });

    // Botón de añadir desde los detalles
    const botonDetalle =
        document.getElementById("anadir-carrito");

    if (botonDetalle) {

        botonDetalle.addEventListener("click", function () {

            const parametrosCarrito =
                new URLSearchParams(window.location.search);

            const idProducto =
                parametrosCarrito.get("id");

            agregarAlCarrito(idProducto);

            botonDetalle.textContent = "Añadido al carrito ✓";

        });

    }

    // Botones de sumar, restar y eliminar
    const listaCarrito =
        document.getElementById("lista-carrito");

    if (listaCarrito) {

        listaCarrito.addEventListener("click", function (evento) {

            const boton = evento.target.closest("button");

            if (!boton) {
                return;
            }

            const accion = boton.dataset.accion;
            const idProducto = boton.dataset.id;

            const carrito = obtenerCarrito();

            const producto = carrito.find(
                function (item) {
                    return item.id === idProducto;
                }
            );

            if (!producto) {
                return;
            }

            if (accion === "sumar") {

                producto.cantidad++;

            }

            if (accion === "restar") {

                producto.cantidad--;

                if (producto.cantidad <= 0) {

                    const indice = carrito.findIndex(
                        function (item) {
                            return item.id === idProducto;
                        }
                    );

                    carrito.splice(indice, 1);

                }

            }

            if (accion === "eliminar") {

                const indice = carrito.findIndex(
                    function (item) {
                        return item.id === idProducto;
                    }
                );

                carrito.splice(indice, 1);

            }

            guardarCarrito(carrito);

            renderizarCarrito();

        });

    }

    // Mostrar carrito al abrir carrito.html
    renderizarCarrito();

    // Botón de tramitar pedido
    const botonTramitar =
        document.getElementById("tramitar-pedido");

    if (botonTramitar) {

        botonTramitar.addEventListener("click", function () {

            const carrito = obtenerCarrito();

            if (carrito.length === 0) {

                alert("Tu carrito está vacío.");

            } else {

                alert(
                    "¡Tu pedido está preparado! " +
                    "La compra online todavía no está conectada."
                );

            }

        });

    }

});
