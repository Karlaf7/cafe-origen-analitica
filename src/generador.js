const { ventas: datos } = require('./datos');

function productosUnicos(lista) {
  const vistos = {};
  const resultado = [];
  for (const venta of lista) {
    if (vistos[venta.producto] === undefined) {
      vistos[venta.producto] = true;
      resultado.push({ producto: venta.producto, precio: venta.precio });
    }
  }
  return resultado;
}

function ciudadesUnicas(lista) {
  const vistas = {};
  const resultado = [];
  for (const venta of lista) {
    const clave = venta.ciudad.trim().toLowerCase();
    if (vistas[clave] === undefined) {
      vistas[clave] = true;
      resultado.push(venta.ciudad.trim());
    }
  }
  return resultado;
}

const PRODUCTOS = productosUnicos(datos);
const CIUDADES = ciudadesUnicas(datos);

function azar(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generarVentas(n) {
  const clientes = Math.max(1, Math.floor(n / 3));
  const ventas = [];
  for (let i = 1; i <= n; i++) {
    const p = PRODUCTOS[azar(0, PRODUCTOS.length - 1)];
    ventas.push({
      id: i,
      fecha: '2026-09-' + String(azar(1, 30)).padStart(2, '0'),
      cliente: 'C' + String(azar(1, clientes)).padStart(2, '0'),
      producto: p.producto,
      ciudad: CIUDADES[azar(0, CIUDADES.length - 1)],
      cantidad: azar(1, 5),
      precio: p.precio,
    });
  }
  return ventas;
}

module.exports = { generarVentas };

if (require.main === module) {
  const ventas = generarVentas(9);
  console.log('Cantidad de ventas generadas:', ventas.length);
  console.log('Primera venta:', ventas[0]);
  console.log('Última venta:', ventas[ventas.length - 1]);
  console.table(ventas);
}