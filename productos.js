/*==========================================
            PRODUCTOS WAANG
==========================================*/

const productos = [

{

id:1,

nombre:"Olive",

precio:1000,

imagen:"https://i.postimg.cc/SjcsSxgW/t-shirt1.jpg",

descripcion:"Oversized color oliva con estampado exclusivo WAANG.",

nuevo:true

},

{

id:2,

nombre:"Black",

precio:1000,

imagen:"https://i.postimg.cc/q6cMj1th/t-shirt2.jpg",

descripcion:"Oversized negra para cualquier ocasión.",

nuevo:true

},

{

id:3,

nombre:"Brown",

precio:1000,

imagen:"https://i.postimg.cc/y3hYvLJD/t-shirt3.jpg",

descripcion:"Diseño café minimalista.",

nuevo:false

},

{

id:4,

nombre:"Beige",

precio:1000,

imagen:"https://i.postimg.cc/30jJntyy/t-shirt4.jpg",

descripcion:"Oversized beige con acabado premium.",

nuevo:false

},

{

id:5,

nombre:"White Flowers",

precio:1000,

imagen:"https://i.postimg.cc/D4QyBxW8/t-shirt5.jpg",

descripcion:"Diseño floral blanco.",

nuevo:true

},

{

id:6,

nombre:"Celeste",

precio:1000,

imagen:"https://i.postimg.cc/XBK7QsZv/t-shirt6.jpg",

descripcion:"Color celeste con estampado exclusivo.",

nuevo:false

},

{

id:7,

nombre:"White Ocean",

precio:1000,

imagen:"https://i.postimg.cc/vx7H301T/t-shirt7.jpg",

descripcion:"Inspirado en el océano.",

nuevo:true

},

{

id:8,

nombre:"Red Flowers",

precio:1000,

imagen:"https://i.postimg.cc/ct74XFKL/t-shirt8.jpg",

descripcion:"Diseño floral rojo.",

nuevo:true

}

];



/*==========================================
        GENERAR PRODUCTOS
==========================================*/

const contenedor = document.getElementById("productos");

if(contenedor){

productos.forEach(producto=>{

contenedor.innerHTML += `

<div class="producto">

<div class="producto-imagen">

<img src="${producto.imagen}"

alt="${producto.nombre}"

loading="lazy">

${producto.nuevo ? '<div class="badge">NUEVO</div>' : ""}

</div>

<div class="producto-info">

<h3>${producto.nombre}</h3>

<span>Oversized WAANG</span>

<p class="precio">

RD$${producto.precio}

</p>

<p class="descripcion">

${producto.descripcion}

</p>

<select id="talla${producto.id}" class="selector-talla">

<option value="S">S</option>

<option value="M">M</option>

<option value="L">L</option>

<option value="XL">XL</option>

</select>

<button

class="btn-comprar"

onclick="agregarProducto(${producto.id})">

Agregar al carrito

</button>

</div>

</div>

`;

});

}
