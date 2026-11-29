Diccionario de datos

| Propiedad | Tipo   | Significado                                                      |
|-----------|--------|------------------------------------------------------------------|
| id        | number | Identificador único de la venta                                  |
| fecha     | string | Fecha de la venta en formato AAAA-MM-DD                          |
| cliente   | string | Código del cliente que realizó la compra                         |
| producto  | string | Nombre del producto vendido, incluye presentación (500 g, 250 g) |
| ciudad    | string | Ciudad donde se hizo la venta o el envío                         |
| cantidad  | number | Unidades vendidas en la transacción                              |
| precio    | number | Precio unitario del producto                                     |

--------------------------------------------------------------------------------------------------------------------------

Problemas encontrados en los datos de la tabla:

1.Ciudad escrita distinto (id 5): aparece como "medellín" en minúscula, mientras los demás registros usan "Medellín".
Decisión: normalizar la ciudad (quitar espacios sobrantes y unificar mayúsculas/minúsculas) antes de agrupar o comparar, para que cuente como la misma ciudad.

2.Clientes repetidos (C01, C02, C03): aparecen en más de una venta.
Decisión: es válido, un cliente puede comprar varias veces. Se conservan todos los registros y se agrupa por cliente cuando se necesite.

3.Cantidad en cero (id 8, cliente C06):** la venta tiene `cantidad: 0`.
Decisión: se excluye de los cálculos de ventas y del ticket, porque no representa una venta real.

----------------------------------------------------------------------------------------------------------------------------

Plan en pseudocódigo de los indicadores

1.valorVenta(venta)
-Recorro: nada, recibe una sola venta.
-Condición: ninguna.
-Acumulo: nada.
-Inicio: no aplica.

    FUNCION valorVenta(venta):
        DEVOLVER venta.cantidad * venta.precio

2.totalVendido(ventas)
-recorro: todas las ventas.
-Condición: si `cantidad > 0`.
-Acumulo: `valorVenta(venta)` en `total`.
-Inicio: `total = 0`.

    FUNCION totalVendido(ventas):
        total = 0
        PARA CADA venta EN ventas:
            SI venta.cantidad > 0:
                total = total + valorVenta(venta)
        DEVOLVER total

3.unidadesVendidas(ventas)
-Recorro: todas las ventas.
-Condición: si `cantidad > 0`.
-Acumulo: `cantidad` en `unidades`.
-Inicio: `unidades = 0`.

    FUNCION unidadesVendidas(ventas):
        unidades = 0
        PARA CADA venta EN ventas:
            SI venta.cantidad > 0:
                unidades = unidades + venta.cantidad
        DEVOLVER unidades

4.ventaMayor(ventas)
-Recorro: todas las ventas.
-Condición: si `cantidad > 0` y su valor supera a `valorMayor`.
-Acumulo: guardo el registro completo en `mayor` y su valor en `valorMayor`.
-Inicio: `mayor = null`, `valorMayor = 0`.

    FUNCION ventaMayor(ventas):
        mayor = null
        valorMayor = 0
        PARA CADA venta EN ventas:
            SI venta.cantidad > 0 Y valorVenta(venta) > valorMayor:
                mayor = venta
                valorMayor = valorVenta(venta)
        DEVOLVER mayor

5.ticketPromedio(ventas)
-Recorro: todas las ventas.
-Condición: si `cantidad > 0`.
-Acumulo: `valorVenta(venta)` en `total` y 1 en `contador`.
-Inicio: `total = 0`, `contador = 0`.

    FUNCION ticketPromedio(ventas):
        total = 0
        contador = 0
        PARA CADA venta EN ventas:
            SI venta.cantidad > 0:
                total = total + valorVenta(venta)
                contador = contador + 1
        SI contador == 0:
            DEVOLVER 0
        DEVOLVER total / contador

6.ventasPorCiudad(ventas, ciudad)
-Recorro: todas las ventas.
-Condición: si `cantidad > 0` y la ciudad de la venta, normalizada, es igual a la ciudad buscada, normalizada.
-Acumulo: `valorVenta(venta)` en `total`.
-Inicio: `total = 0`.

    FUNCION ventasPorCiudad(ventas, ciudad):
        total = 0
        PARA CADA venta EN ventas:
            SI venta.cantidad > 0 Y normalizar(venta.ciudad) == normalizar(ciudad):
                total = total + valorVenta(venta)
        DEVOLVER total

----------------------------------------------------------------------------------------------------------------------------

Verificación manual (tablas de traza)

Traza 1: totalVendido(ventas)
Inicio: `total = 0`. Se suma `cantidad × precio` solo si `cantidad > 0`.

| id | cantidad | precio | ¿cantidad > 0? | valor | total acumulado |
|----|----------|--------|----------------|-------|-----------------|
| 1  | 2 | 42000  | sí | 84000  | 84000  |
| 2  | 1 | 26000  | sí | 26000  | 110000 |
| 3  | 1 | 95000  | sí | 95000  | 205000 |
| 4  | 1 | 42000  | sí | 42000  | 247000 |
| 5  | 3 | 45000  | sí | 135000 | 382000 |
| 6  | 2 | 26000  | sí | 52000  | 434000 |
| 7  | 1 | 120000 | sí | 120000 | 554000 |
| 8  | 0 | 42000  | no | se omite | 554000 |
| 9  | 2 | 45000  | sí | 90000  | 644000 |
| 10 | 4 | 42000  | sí | 168000 | 812000 |
| 11 | 1 | 95000  | sí | 95000  | 907000 |
| 12 | 3 | 26000  | sí | 78000  | 985000 |

Resultado a mano: 985000.

Traza 2: ventaMayor(ventas)
Inicio: `mayor = null`, `valorMayor = 0`. Se actualiza si la venta es válida y su valor supera a `valorMayor`.

| id | valor | ¿supera a valorMayor? | mayor | valorMayor |
|----|-------|-----------------------|-------|------------|
| 1  | 84000  | sí | id 1  | 84000  |
| 2  | 26000  | no | id 1  | 84000  |
| 3  | 95000  | sí | id 3  | 95000  |
| 4  | 42000  | no | id 3  | 95000  |
| 5  | 135000 | sí | id 5  | 135000 |
| 6  | 52000  | no | id 5  | 135000 |
| 7  | 120000 | no | id 5  | 135000 |
| 8  | cantidad 0 | se omite | id 5 | 135000 |
| 9  | 90000  | no | id 5  | 135000 |
| 10 | 168000 | sí | id 10 | 168000 |
| 11 | 95000  | no | id 10 | 168000 |
| 12 | 78000  | no | id 10 | 168000 |

Resultado a mano: el registro del id 10 (Origen Huila 500 g, Pereira, C07).

---------------------------------------------------------------------------------------------------------------------------

Preguntas que responde cada función

valorVenta(venta)
-¿Qué recorro? Nada, recibe una sola venta.
-¿Qué filtro? Nada.
-¿Qué transformo? La venta en su valor: `cantidad × precio`.
-¿Qué acumulo? Nada.
-¿Cómo agrupo? No agrupa.

totalVendido(ventas)
-¿Qué recorro? Todas las ventas con `for...of`.
-¿Qué filtro? Las que tienen `cantidad > 0`.
-¿Qué transformo? Cada venta en su valor con `valorVenta`.
-¿Qué acumulo? La suma de valores en `total`, que inicia en 0.
-¿Cómo agrupo? No agrupa.

unidadesVendidas(ventas)
-¿Qué recorro?** Todas las ventas.
-¿Qué filtro?** Las que tienen `cantidad > 0`.
-¿Qué transformo?** Nada, usa `cantidad` tal cual.
-¿Qué acumulo?** La suma de unidades en `unidades`, que inicia en 0.
-¿Cómo agrupo?** No agrupa.

ventaMayor(ventas)
-¿Qué recorro? Todas las ventas.
-¿Qué filtro? Las que tienen `cantidad > 0` y un valor mayor que `valorMayor`.
-¿Qué transformo? Cada venta en su valor, para compararla.
-¿Qué acumulo? El registro completo en `mayor` y su valor en `valorMayor`
-¿Cómo agrupo? No agrupa.

ticketPromedio(ventas)
-¿Qué recorro?** Todas las ventas.
-¿Qué filtro?** Las que tienen `cantidad > 0`.
-¿Qué transformo?** Cada venta en su valor.
-¿Qué acumulo?** La suma en `total` y el conteo en `contador`, ambos desde 0. Al final divide.
-¿Cómo agrupo?** No agrupa.

ventasPorCiudad(ventas, ciudad)
-¿Qué recorro? Todas las ventas.
-¿Qué filtro? Las que tienen `cantidad > 0` y cuya ciudad normalizada es igual a la buscada.
-¿Qué transformo? La ciudad con `normalizar` y cada venta en su valor.
-¿Qué acumulo? La suma de valores en `total`, que inicia en 0.
-¿Cómo agrupo? No agrupa, busca una sola ciudad.

totalPorCiudad(ventas)
-¿Qué recorro? Todas las ventas.
-¿Qué filtro? Las que tienen `cantidad > 0`.
-¿Qué transformo? La ciudad con `normalizar` y cada venta en su valor.
-¿Qué acumulo? La suma de valores en `porCiudad[ciudad]`; cada ciudad inicia en 0.
-¿Cómo agrupo? Por ciudad normalizada, usando un objeto.

unidadesPorProducto(ventas)
-¿Qué recorro? Todas las ventas.
-¿Qué filtro? Las que tienen `cantidad > 0`.
-¿Qué transformo? Nada, usa `cantidad`.
-¿Qué acumulo? La suma de unidades en `porProducto[producto]`; cada producto inicia en 0.
-¿Cómo agrupo? Por nombre de producto, usando un objeto.

topProductosPorValor(ventas, k)
-¿Qué recorro? Todas las ventas y luego los productos del objeto.
-¿Qué filtro? Las ventas con `cantidad > 0`; al final se queda solo con los k primeros.
-¿Qué transformo? Cada venta en su valor, y el objeto en una lista de `{ producto, total }`.
-¿Qué acumulo? La suma de valores en `porProducto[producto]`.
-¿Cómo agrupo? Por producto; luego ordena de mayor a menor sobre una lista nueva, sin tocar `ventas`.

totalVendidoM(ventas)
-¿Qué recorro? Todas las ventas, con `filter` y `reduce`.
-¿Qué filtro? Con `filter`: `cantidad > 0`.
-¿Qué transformo? Cada venta en su valor dentro de `reduce`.
-¿Qué acumulo? `reduce` acumula el total, con valor inicial 0.
-¿Cómo agrupo? No agrupa.

unidadesVendidasM(ventas)
-¿Qué recorro? Todas las ventas.
-¿Qué filtro? Con `filter`: `cantidad > 0`.
-¿Qué transformo? Nada.
-¿Qué acumulo? `reduce` acumula las unidades, con valor inicial 0.
-¿Cómo agrupo? No agrupa.

ventasPorCiudadM(ventas, ciudad)
-¿Qué recorro? Todas las ventas.
-¿Qué filtro? Con `filter`: `cantidad > 0` y ciudad normalizada igual a la buscada.
-¿Qué transformo? Cada venta en su valor.
-¿Qué acumulo? `reduce` acumula el total, con valor inicial 0.
-¿Cómo agrupo? No agrupa, busca una sola ciudad.

-----------------------------------------------------------------------------------------------------------------------

Errores reportados por Gerencia

Mensaje de la gerente: "1. Bogotá me aparece dos veces. 2. El ticket promedio da NaN cuando filtro un día sin ventas."

Con mi versión actual de `analitica.js` ninguno de los dos errores se presenta. Para demostrarlo creé `src/errores.js`, que compara una versión ingenua (sin la corrección) con mis funciones reales, usando las mismas entradas.

Error 1: "Bogotá me aparece dos veces"

-Síntoma: en las ventas por ciudad, Bogotá aparece en dos filas separadas.
-Entrada que lo produce: dos ventas de la misma ciudad escritas distinto: `ciudad: 'Bogotá'` (id 101, 120000) y `ciudad: 'Bogotá '` con un espacio al final (id 102, 95000). En los 12 datos de la muestra todas las Bogotá están escritas igual, por eso el error solo se ve con esta entrada.
-Hipótesis: si se agrupa usando el texto original de la ciudad como clave del objeto, `'Bogotá'` y `'Bogotá '` son claves distintas y el grupo se duplica.
-Prueba realizada: ejecuté `node src/errores.js`. Resultado de mi terminal:

      Ingenua: { 'Bogotá': 120000, 'Bogotá ': 95000 }
      Actual:  { 'bogotá': 215000 }
      Claves ingenua: 2
      Claves actual:  1

  La versión sin normalizar produce 2 claves (el error). Mi `totalPorCiudad` produce 1 sola con 215000, que es 120000 + 95000.
-Causa: no se normalizaba el nombre de la ciudad antes de usarlo como clave.
-Corrección: `totalPorCiudad` aplica `normalizar` (`trim()` y `toLowerCase()`) antes de agrupar. Por eso mi versión ya no presenta el error. Con los 12 datos de la muestra devuelve exactamente cuatro ciudades (`medellín`, `bogotá`, `cali`, `pereira`) y la suma da 985000.

Error 2: "El ticket promedio da NaN cuando filtro un día sin ventas"

-Síntoma: el ticket promedio aparece como `NaN`.
-Entrada que lo produce: un arreglo sin ventas válidas: un día sin registros (`2026-09-10`, que no existe en los datos) o un arreglo con solo la venta de `cantidad: 0` (id 8).
-Hipótesis: el ticket es total ÷ número de ventas válidas. Sin ventas válidas queda `0 / 0`, que en JavaScript da `NaN`.
-Prueba realizada: ejecuté `node src/errores.js`. Resultado de mi terminal:

      Día sin ventas, ingenua: NaN
      Día sin ventas, actual:  0
      Solo cantidad 0, ingenua: NaN
      Solo cantidad 0, actual:  0
      Resumen día sin ventas: { fecha: '2026-09-10', cantidadVentas: 0, unidades: 0, total: 0 }
      total / cantidadVentas (ingenuo): NaN

  La versión ingenua (`total / contador`) da `NaN` en los dos casos. Mi `ticketPromedio` devuelve `0`. El resumen del día sin ventas muestra todo en 0, y dividir `total / cantidadVentas` directamente vuelve a dar `NaN`, lo que confirma la causa.
-Causa: división entre cero, porque no se verificaba que hubiera ventas válidas antes de dividir.
-Corrección: `ticketPromedio` tiene `if (contador === 0) { return 0; }` antes de dividir. En el reporte, un día sin ventas muestra "No hubo ventas este día" en lugar de calcular un promedio.

Conclusión

Reproduje ambos errores con versiones ingenuas y comprobé que mis funciones actuales no los presentan: 2 claves contra 1 en el error 1, y `NaN` contra `0` en el error 2.