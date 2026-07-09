/*=================================================
                WAANG STORE V2
=================================================*/

let carrito = [];

const panelCarrito = document.getElementById("carrito");

const overlay = document.getElementById("overlayCarrito");

const abrir = document.getElementById("abrirCarrito");

const cerrar = document.getElementById("cerrarCarrito");

const contador = document.getElementById("contador");

const lista = document.getElementById("itemsCarrito");

const subtotalHTML = document.getElementById("subtotal");

const envioHTML = document.getElementById("envioTotal");

const totalHTML = document.getElementById("total");

const selectorEnvio = document.getElementById("tipoEnvio");



/*==========================================
            ABRIR CARRITO
==========================================*/

if(abrir){

abrir.addEventListener("click",()=>{

panelCarrito.classList.add("activo");

overlay.classList.add("activo");

});

}



/*==========================================
            CERRAR CARRITO
==========================================*/

if(cerrar){

cerrar.addEventListener("click",cerrarCarrito);

}

if(overlay){

overlay.addEventListener("click",cerrarCarrito);

}

function cerrarCarrito(){

panelCarrito.classList.remove("activo");

overlay.classList.remove("activo");

}





/*==========================================
        AGREGAR PRODUCTO
==========================================*/

function agregarProducto(id){

const producto = productos.find(p=>p.id===id);

const talla = document.getElementById("talla"+id).value;

const existe = carrito.find(item=>

item.id===id && item.talla===talla

);

if(existe){

existe.cantidad++;

}else{

carrito.push({

id:producto.id,

nombre:producto.nombre,

precio:producto.precio,

imagen:producto.imagen,

talla:talla,

cantidad:1

});

}

actualizarCarrito();

}





/*==========================================
        ELIMINAR PRODUCTO
==========================================*/

function eliminarProducto(index){

carrito.splice(index,1);

actualizarCarrito();

}





/*==========================================
        CAMBIAR CANTIDAD
==========================================*/

function cambiarCantidad(index,cambio){

carrito[index].cantidad+=cambio;

if(carrito[index].cantidad<=0){

carrito.splice(index,1);

}

actualizarCarrito();

}





/*==========================================
        ACTUALIZAR CARRITO
==========================================*/

function actualizarCarrito(){

lista.innerHTML="";

let totalProductos=0;

carrito.forEach((producto,index)=>{

totalProductos+=producto.cantidad;

lista.innerHTML+=`

<div class="item-carrito">

<img src="${producto.imagen}">

<div class="item-info">

<h4>${producto.nombre}</h4>

<p>Talla: ${producto.talla}</p>

<p>

RD$${producto.precio}

</p>

<div class="cantidad">

<button onclick="cambiarCantidad(${index},-1)">

−

</button>

<span>

${producto.cantidad}

</span>

<button onclick="cambiarCantidad(${index},1)">

+

</button>

</div>

<button

class="btn-eliminar"

onclick="eliminarProducto(${index})">

Eliminar

</button>

</div>

</div>

`;

});

contador.innerHTML=totalProductos;

calcularTotal();

}
/*==========================================
        CALCULAR PROMOCIONES
==========================================*/

function calcularSubtotal(){

let cantidad=0;

carrito.forEach(producto=>{

cantidad+=producto.cantidad;

});

let subtotal=0;

while(cantidad>=3){

subtotal+=2200;

cantidad-=3;

}

if(cantidad===2){

subtotal+=1500;

}

if(cantidad===1){

subtotal+=1000;

}

return subtotal;

}





/*==========================================
        CALCULAR TOTAL
==========================================*/

function calcularTotal(){

const subtotal=calcularSubtotal();

const envio=Number(selectorEnvio.value);

subtotalHTML.innerHTML=subtotal.toLocaleString();

envioHTML.innerHTML=envio.toLocaleString();

totalHTML.innerHTML=(subtotal+envio).toLocaleString();

guardarCarrito();

}





/*==========================================
        CAMBIO DE ENVÍO
==========================================*/

selectorEnvio.addEventListener("change",()=>{

calcularTotal();

});





/*==========================================
        GUARDAR CARRITO
==========================================*/

function guardarCarrito(){

localStorage.setItem(

"waang-carrito",

JSON.stringify(carrito)

);

localStorage.setItem(

"waang-envio",

selectorEnvio.value

);

}





/*==========================================
        CARGAR CARRITO
==========================================*/

function cargarCarrito(){

const datos=

localStorage.getItem("waang-carrito");

if(datos){

carrito=JSON.parse(datos);

}

const envio=

localStorage.getItem("waang-envio");

if(envio){

selectorEnvio.value=envio;

}

actualizarCarrito();

}





/*==========================================
        VACIAR CARRITO
==========================================*/

function vaciarCarrito(){

carrito=[];

actualizarCarrito();

}





/*==========================================
        ANIMACIÓN CONTADOR
==========================================*/

function animarContador(){

contador.classList.add("animar");

setTimeout(()=>{

contador.classList.remove("animar");

},300);

}





/*==========================================
        MODIFICAR actualizarCarrito()
==========================================*/

/*

Dentro de actualizarCarrito(),

después de:

contador.innerHTML=totalProductos;

agrega esta línea:

animarContador();

*/




/*==========================================
        FORMATO MONEDA
==========================================*/

function formato(numero){

return "RD$"+numero.toLocaleString();

}
/*==========================================
        ENVIAR PEDIDO POR WHATSAPP
==========================================*/

const btnWhatsApp=document.getElementById("btnWhatsApp");

if(btnWhatsApp){

btnWhatsApp.addEventListener("click",enviarWhatsApp);

}

function enviarWhatsApp(){

if(carrito.length===0){

alert("Agrega al menos un producto al carrito.");

return;

}

const nombre=document.getElementById("nombre").value.trim();

const telefono=document.getElementById("telefono").value.trim();

const direccion=document.getElementById("direccion").value.trim();

const referencia=document.getElementById("referencia").value.trim();

if(nombre===""){

alert("Ingresa tu nombre.");

document.getElementById("nombre").focus();

return;

}

if(telefono===""){

alert("Ingresa tu teléfono.");

document.getElementById("telefono").focus();

return;

}

if(selectorEnvio.value==="0"){

alert("Selecciona un método de entrega.");

selectorEnvio.focus();

return;

}

let detalle="";

carrito.forEach(producto=>{

detalle+=

`🧥 ${producto.nombre}
Talla: ${producto.talla}
Cantidad: ${producto.cantidad}

`;

});

const subtotal=calcularSubtotal();

const envio=Number(selectorEnvio.value);

const total=subtotal+envio;

const metodo=

selectorEnvio.options[
selectorEnvio.selectedIndex
].text;

const mensaje=

`🖤 *NUEVO PEDIDO WAANG*

━━━━━━━━━━━━━━━

👤 *Cliente*
${nombre}

📞 *Teléfono*
${telefono}

📍 *Dirección*
${direccion}

📌 *Referencia*
${referencia}

━━━━━━━━━━━━━━━

🛍️ *PRODUCTOS*

${detalle}

━━━━━━━━━━━━━━━

💵 Subtotal:
RD$${subtotal.toLocaleString()}

🚚 Envío:
RD$${envio.toLocaleString()}

💰 TOTAL:
RD$${total.toLocaleString()}

━━━━━━━━━━━━━━━

🚚 Método de entrega

${metodo}

━━━━━━━━━━━━━━━

Gracias por elegir WAANG 🤍

Instagram:
@waangrd`;

const url=

"https://wa.me/18097084033?text="+
encodeURIComponent(mensaje);

window.open(url,"_blank");

setTimeout(()=>{

if(confirm("¿Deseas limpiar el carrito?")){

vaciarCarrito();

document.getElementById("nombre").value="";

document.getElementById("telefono").value="";

document.getElementById("direccion").value="";

document.getElementById("referencia").value="";

selectorEnvio.selectedIndex=0;

guardarCarrito();

}

},500);

}





/*==========================================
        LOADER
==========================================*/

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

setTimeout(()=>{

loader.classList.add("oculto");

},700);

});





/*==========================================
        INICIAR
==========================================*/

cargarCarrito();
/*==========================================
        ANIMACIONES AL HACER SCROLL
==========================================*/

const elementosAnimados=document.querySelectorAll(

".beneficio,.producto,.card-info,.promo-card,.paso,.envio,.faq-item"

);

const observador=new IntersectionObserver((entradas)=>{

entradas.forEach((entrada)=>{

if(entrada.isIntersecting){

entrada.target.classList.add("visible");

}

});

},{

threshold:0.15

});

elementosAnimados.forEach((elemento)=>{

elemento.classList.add("fade-up");

observador.observe(elemento);

});





/*==========================================
        HEADER AL HACER SCROLL
==========================================*/

const header=document.querySelector(".header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.style.background="rgba(255,255,255,.98)";

header.style.boxShadow="0 10px 30px rgba(0,0,0,.08)";

}else{

header.style.background="rgba(255,255,255,.90)";

header.style.boxShadow="none";

}

});





/*==========================================
        BOTÓN VOLVER ARRIBA
==========================================*/

const volver=document.createElement("button");

volver.innerHTML="↑";

volver.className="btn-top";

document.body.appendChild(volver);

window.addEventListener("scroll",()=>{

if(window.scrollY>600){

volver.classList.add("mostrar");

}else{

volver.classList.remove("mostrar");

}

});

volver.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});





/*==========================================
        EFECTO IMAGEN PRODUCTO
==========================================*/

document.addEventListener("mouseover",(e)=>{

const imagen=e.target.closest(".producto-imagen img");

if(imagen){

imagen.style.transform="scale(1.08)";

}

});

document.addEventListener("mouseout",(e)=>{

const imagen=e.target.closest(".producto-imagen img");

if(imagen){

imagen.style.transform="scale(1)";

}

});





/*==========================================
        NOTIFICACIÓN
==========================================*/

function mostrarToast(texto){

const toast=document.createElement("div");

toast.className="toast";

toast.innerHTML=texto;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("mostrar");

},100);

setTimeout(()=>{

toast.classList.remove("mostrar");

setTimeout(()=>{

toast.remove();

},400);

},2500);

}





/*==========================================
        REEMPLAZAR agregarProducto()
==========================================*/

/*

Dentro de agregarProducto(),

después de

actualizarCarrito();

agrega:

mostrarToast("Producto agregado al carrito 🛍️");

animarContador();

*/





/*==========================================
        ATAJO ESC
==========================================*/

document.addEventListener("keydown",(e)=>{

if(e.key==="Escape"){

cerrarCarrito();

}

});





/*==========================================
        PREPARADO PARA FUTURAS COLECCIONES
==========================================*/

function buscarProducto(id){

return productos.find(

producto=>producto.id===id

);

}





/*==========================================
        PRELOAD IMÁGENES
==========================================*/

productos.forEach(producto=>{

const img=new Image();

img.src=producto.imagen;

});





/*==========================================
        MENSAJE EN CONSOLA
==========================================*/

console.log(`

██████╗
██╗    ██╗ █████╗  █████╗ ███╗   ██╗ ██████╗
██║    ██║██╔══██╗██╔══██╗████╗  ██║██╔════╝
██║ █╗ ██║███████║███████║██╔██╗ ██║██║  ███╗
██║███╗██║██╔══██║██╔══██║██║╚██╗██║██║   ██║
╚███╔███╔╝██║  ██║██║  ██║██║ ╚████║╚██████╔╝
 ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝

WAANG STORE V2

Desarrollado para WAANG RD

`);
