import {
  db,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "./firebase.js";

const nombre =
document.getElementById("nombre");

const precio =
document.getElementById("precio");

const stock =
document.getElementById("stock");

const btnGuardar =
document.getElementById("btnGuardar");

const listaProductos =
document.getElementById("listaProductos");

const totalProductos =
document.getElementById("totalProductos");

const stockBajo =
document.getElementById("stockBajo");

const buscador =
document.getElementById("buscador");

const modalEditar =
document.getElementById("modalEditar");

const editNombre =
document.getElementById("editNombre");

const editPrecio =
document.getElementById("editPrecio");

const editStock =
document.getElementById("editStock");

const btnActualizar =
document.getElementById("btnActualizar");

const btnCerrar =
document.getElementById("btnCerrar");

let idProductoEditar = "";


// =========================
// GUARDAR PRODUCTO
// =========================

btnGuardar.addEventListener(
  "click",
  async () => {

    try {

      await addDoc(
        collection(db, "productos"),
        {

          nombre: nombre.value,

          precio: Number(precio.value),

          stock: Number(stock.value)

        }
      );

      alert("Producto guardado");

      nombre.value = "";
      precio.value = "";
      stock.value = "";

      mostrarProductos();

    } catch (error) {

      console.log(error);

    }

  }
);


// =========================
// MOSTRAR PRODUCTOS
// =========================

async function mostrarProductos(){

  listaProductos.innerHTML = "";

  let total = 0;
  let bajos = 0;

  const querySnapshot = await getDocs(
    collection(db, "productos")
  );

  querySnapshot.forEach((doc) => {

    const producto = doc.data();

    if(

      producto.nombre
      .toLowerCase()
      .includes(
        buscador.value.toLowerCase()
      )

    ){

      total++;

      if(producto.stock <= 5){
        bajos++;
      }

      totalProductos.textContent = total;

      stockBajo.textContent = bajos;

      listaProductos.innerHTML += `

        <tr>

          <td>
            ${producto.nombre}
          </td>

          <td>
            S/ ${producto.precio}
          </td>

          <td>
            ${producto.stock}
          </td>

          <td>

            ${
              producto.stock <= 5

              ? `<span style="color:red;">
                  Stock Bajo
                 </span>`

              : `<span style="color:green;">
                  Disponible
                 </span>`
            }

          </td>

          <td>

            <button
              onclick="
                editarProducto(
                  '${doc.id}',
                  '${producto.nombre}',
                  '${producto.precio}',
                  '${producto.stock}'
                )
              "
            >
              Editar
            </button>

            <button
              onclick="
                eliminarProducto(
                  '${doc.id}'
                )
              "
            >
              Eliminar
            </button>

            <button
              onclick="
                venderProducto(
                  '${doc.id}',
                  ${producto.stock}
                )
              "
            >
              Vender
            </button>

          </td>

        </tr>

      `;

    }

  });

}


// =========================
// ABRIR MODAL EDITAR
// =========================

window.editarProducto = (
  id,
  nombreProducto,
  precioProducto,
  stockProducto
) => {

  modalEditar.style.display = "flex";

  editNombre.value = nombreProducto;

  editPrecio.value = precioProducto;

  editStock.value = stockProducto;

  idProductoEditar = id;

};


// =========================
// CERRAR MODAL
// =========================

btnCerrar.addEventListener(
  "click",
  () => {

    modalEditar.style.display = "none";

  }
);


// =========================
// ACTUALIZAR PRODUCTO
// =========================

btnActualizar.addEventListener(
  "click",
  async () => {

    const referencia = doc(
      db,
      "productos",
      idProductoEditar
    );

    await updateDoc(
      referencia,
      {

        nombre: editNombre.value,

        precio: Number(editPrecio.value),

        stock: Number(editStock.value)

      }
    );

    alert("Producto actualizado");

    modalEditar.style.display = "none";

    mostrarProductos();

  }
);


// =========================
// VENDER PRODUCTO
// =========================

window.venderProducto = async (
  id,
  stockActual
) => {

  if(stockActual <= 0){

    alert("No hay stock disponible");

    return;

  }

  const cantidad = Number(
    prompt("Cantidad a vender:")
  );

  if(
    !cantidad ||
    cantidad <= 0
  ){
    return;
  }

  if(cantidad > stockActual){

    alert("Stock insuficiente");

    return;

  }

  const nuevoStock =
  stockActual - cantidad;

  const referencia = doc(
    db,
    "productos",
    id
  );

  await updateDoc(
    referencia,
    {

      stock: nuevoStock

    }
  );

  await addDoc(
    collection(db, "ventas"),
    {

      productoId: id,

      cantidad: cantidad,

      fecha:
      new Date().toLocaleString()

    }
  );

  alert("Venta realizada");

  mostrarProductos();

};


// =========================
// ELIMINAR PRODUCTO
// =========================

window.eliminarProducto =
async (id) => {

  const confirmar = confirm(
    "¿Deseas eliminar este producto?"
  );

  if(confirmar){

    await deleteDoc(
      doc(db, "productos", id)
    );

    mostrarProductos();

  }

};


// =========================
// BUSCADOR
// =========================

buscador.addEventListener(
  "input",
  () => {

    mostrarProductos();

  }
);


// =========================
// INICIO
// =========================

mostrarProductos();