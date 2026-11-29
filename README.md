Café Origen – Analítica de ventas

Proyecto en Node.js que analiza las ventas de una tienda de café (12 registros de septiembre de 2026) y genera un informe con indicadores: totales, ventas por ciudad, unidades por producto y productos que más dinero generan.

Estructura

-`src/datos.js`: arreglo con los 12 registros de ventas.
-`src/analitica.js`: funciones de análisis (con ciclos `for...of` y con métodos de arreglo).
-`src/explorar.js`: muestra la cantidad de registros, el primero, el último y la tabla completa.
-`src/verificar.js`: compara cada versión con ciclo contra su versión con métodos y muestra OK o DIFERENTE.
-`src/errores.js`: reproduce los dos errores reportados por Gerencia y demuestra que ya no ocurren.
-`src/reportes.js`: informe final con formato en pesos colombianos.
-`bitacora.md`: diccionario de datos, casos borde, pseudocódigo, trazas y errores documentados.

Cómo ejecutarlo

Desde la raíz del proyecto:

    node src/explorar.js     # explora los datos
    node src/verificar.js    # compara ciclo vs métodos
    node src/errores.js      # reproduce los errores de Gerencia
    node src/reportes.js     # genera el informe de ventas

Preguntas que responde

-¿Cuánto dinero se vendió en total? (`totalVendido`)
-¿Cuántas unidades se vendieron? (`unidadesVendidas`)
-¿Cuál fue la venta de mayor valor? (`ventaMayor`)
-¿Cuál es el ticket promedio por venta? (`ticketPromedio`)
-¿Cuánto se vendió en una ciudad? (`ventasPorCiudad`)
-¿Cuánto vendió cada ciudad? (`totalPorCiudad`)
-¿Cuántas unidades se vendieron de cada producto? (`unidadesPorProducto`)
-¿Cuáles son los productos que más dinero generaron? (`topProductosPorValor`)
-¿Cómo le fue a un día concreto, con ventas o sin ellas? (`ventasDelDia`)

Decisiones importantes

-Las ventas con `cantidad = 0` (id 8) no cuentan en ningún indicador.
-Los nombres de ciudad se normalizan con `trim()` y `toLowerCase()`, así que "Bogotá" y "Bogotá " son el mismo grupo.
-Con un arreglo vacío, los totales devuelven `0`, `ventaMayor` devuelve `null` y las funciones que agrupan devuelven `{}` o `[]`. Nunca `NaN`.

Los detalles están en `bitacora.md`.