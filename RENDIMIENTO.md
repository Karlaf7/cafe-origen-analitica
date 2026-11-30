## RENDIMIENTO — Motor de analítica Café Origen

Medición con 10.000 ventas generadas con `generarVentas(10000)`.

Cómo se cuentan las operaciones: visitas (elementos que entran al ciclo) más comparaciones (`if` evaluados), medidas con las versiones instrumentadas de `medir.js`. Donde no hay versión instrumentada, la cifra sale de leer el código y se marca como "por código".

primeraVenta
- Qué hace: devuelve `ventas[0]`.
- Tiempo: O(1)
- Espacio: O(1)
- Justificación: acceso por índice, sin ciclo.
- Con 10.000 ventas: 1 operación (medido).

valorVenta
- Qué hace: calcula cantidad × precio de una venta.
- Tiempo: O(1)
- Espacio: O(1)
- Justificación: una sola multiplicación.
- Con 10.000 ventas: 1 operación (por código).

normalizar
- Qué hace: quita espacios y pasa a minúsculas un texto (trim + toLowerCase).
- Tiempo: O(1)
- Espacio: O(1)
- Justificación: se aplica a un solo texto corto, sin recorrer el arreglo de ventas.
- Con 10.000 ventas: 1 operación por llamada (por código).

totalVendido
- Qué hace: suma el valor de las ventas válidas.
- Tiempo: O(n)
- Espacio: O(1)
- Justificación: un recorrido y un acumulador.
- Con 10.000 ventas: 20.000 operaciones (medido).

unidadesVendidas
- Qué hace: suma las unidades de las ventas válidas.
- Tiempo: O(n)
- Espacio: O(1)
- Justificación: un recorrido y un acumulador.
- Con 10.000 ventas: ≈ 20.000 operaciones (por código).

ventaMayor
- Qué hace: devuelve el registro de mayor valor.
- Tiempo: O(n)
- Espacio: O(1)
- Justificación: un recorrido; guarda una referencia y un número.
- Con 10.000 ventas: 30.000 operaciones (medido).

ticketPromedio
- Qué hace: divide el total entre el número de ventas válidas.
- Tiempo: O(n)
- Espacio: O(1)
- Justificación: un recorrido con dos acumuladores.
- Con 10.000 ventas: ≈ 20.000 operaciones (por código).

ventasPorCiudad
- Qué hace: total vendido en una ciudad.
- Tiempo: O(n)
- Espacio: O(1)
- Justificación: un recorrido; normaliza para comparar.
- Con 10.000 ventas: ≈ 20.000 operaciones (por código).

ventasDelDia
- Qué hace: resumen de las ventas de un día.
- Tiempo: O(n)
- Espacio: O(1)
- Justificación: un recorrido y tres acumuladores.
- Con 10.000 ventas: ≈ 20.000 operaciones (por código).

totalVendidoM
- Qué hace: suma el valor de las ventas válidas con filter + reduce.
- Tiempo: O(n)
- Espacio: O(n)
- Justificación: filter recorre las n ventas y crea un arreglo intermedio; reduce lo recorre con valor inicial 0.
- Con 10.000 ventas: ≈ 20.000 operaciones (por código).

unidadesVendidasM
- Qué hace: suma las unidades de las ventas válidas con filter + reduce.
- Tiempo: O(n)
- Espacio: O(n)
- Justificación: igual que totalVendidoM: dos pasadas y un arreglo intermedio.
- Con 10.000 ventas: ≈ 20.000 operaciones (por código).

ventasPorCiudadM
- Qué hace: total vendido en una ciudad con filter + reduce.
- Tiempo: O(n)
- Espacio: O(n)
- Justificación: filter recorre las n ventas y guarda las de esa ciudad (en el peor caso, todas); reduce suma esas.
- Con 10.000 ventas: entre 10.000 y 20.000 operaciones (por código).

totalPorCiudad
- Qué hace: total vendido por cada ciudad, en un objeto.
- Tiempo: O(n)
- Espacio: O(c), con c = ciudades distintas (4 aquí; c ≤ n).
- Justificación: un recorrido; el objeto tiene una clave por ciudad, no por venta.
- Con 10.000 ventas: 30.000 operaciones (medido).

unidadesPorProducto
- Qué hace: unidades vendidas por producto, en un objeto.
- Tiempo: O(n)
- Espacio: O(p), con p = productos distintos (5 aquí).
- Justificación: un recorrido; una clave por producto.
- Con 10.000 ventas: ≈ 20.000 operaciones (por código).

topProductosPorValor
- Qué hace: devuelve los k productos que más dinero generaron.
- Tiempo: O(n + p log p)
- Espacio: O(p)
- Justificación: un recorrido, más `sort` de p productos; la copia `[...lista]` cuesta memoria.
- Con 10.000 ventas: 10.000 visitas + ordenar 5 productos.

totalCiudadCadena
- Qué hace: total de una ciudad con `map`, `filter`, `map` y `reduce`.
- Tiempo: O(n)
- Espacio: O(n)
- Justificación: 4 recorridos (≈ 4n, que se simplifica a n) y 3 arreglos intermedios.
- Con 10.000 ventas: mismo valor que la versión de una pasada (medido).

totalCiudadUnaPasada
- Qué hace: total de una ciudad con un solo ciclo.
- Tiempo: O(n)
- Espacio: O(1)
- Justificación: 1 recorrido, 0 arreglos intermedios.
- Con 10.000 ventas: mismo valor que la cadena (medido).

clientesRecurrentes
- Qué hace: devuelve los clientes con más de una compra.
- Tiempo: O(n²)
- Espacio: O(n)
- Justificación: ciclo dentro de ciclo, n(n−1)/2 comparaciones; `includes` suma una constante pero no cambia la clase.
- Con 10.000 ventas: 49.995.000 comparaciones; tiempo medido: (pon aquí tu valor).

generarVentas
- Qué hace: crea n ventas aleatorias.
- Tiempo: O(n)
- Espacio: O(n)
- Justificación: un ciclo que construye un arreglo de n elementos.
- Con 10.000 ventas: 10.000 ventas creadas.

--------------------------------------------------------------------------------------------------------------------------

## Lectura rápida

- Las funciones de un solo ciclo con acumuladores son O(n) en tiempo y O(1) en espacio.
- Las versiones con métodos (M) y totalCiudadCadena son O(n) en tiempo igual que las de ciclo, pero gastan O(n) en memoria por los arreglos intermedios; las de ciclo gastan O(1).
- Las que agrupan usan memoria según el número de grupos, no según las ventas.
- `clientesRecurrentes` es la única O(n²): con 10.000 ventas hace casi 50 millones de comparaciones, frente a 20.000 de `totalVendido`.
- Con 100.000 ventas, `clientesRecurrentes` tardó unos 99 segundos; las demás siguen siendo casi instantáneas.

---------------------------------------------------------------------------------------------------------------------------

## Proyección: 1.000.000 de ventas

Base de la proyección: las operaciones medidas con 10.000 ventas (2n, 3n) y el tiempo medido de `clientesRecurrentes` con 100.000 ventas (1 min 39,4 s). Una función O(n) crece en proporción directa a n (100 veces más ventas, 100 veces más operaciones). Una función O(n²) crece con el cuadrado (100 veces más ventas, 10.000 veces más operaciones).

Funciones O(1): primeraVenta, valorVenta, normalizar
- Operaciones con 1.000.000 de ventas: 1 (no cambia).
- Tiempo: no cambia.

Un recorrido, O(n): totalVendido, unidadesVendidas, ticketPromedio, ventasPorCiudad, ventasDelDia, unidadesPorProducto
- Operaciones con 1.000.000 de ventas: ≈ 2.000.000 (2n; totalVendido medido con 10.000: 20.000).
- Tiempo: no lo medí; crece 100 veces respecto a 10.000 ventas, nada comparable con los minutos de clientesRecurrentes.

ventaMayor y totalPorCiudad, O(n)
- Operaciones con 1.000.000 de ventas: 3.000.000 (3n; medido con 10.000: 30.000).
- Tiempo: no lo medí; mismo crecimiento lineal.

totalVendidoM, unidadesVendidasM, ventasPorCiudadM, totalCiudadCadena, O(n)
- Operaciones con 1.000.000 de ventas: entre 2.000.000 y 4.000.000.
- Memoria: arreglos intermedios de hasta 1.000.000 de elementos.

totalCiudadUnaPasada, O(n)
- Operaciones con 1.000.000 de ventas: 1.000.000, sin arreglos intermedios.

topProductosPorValor, O(n + p log p)
- Operaciones con 1.000.000 de ventas: 1.000.000 de visitas, más ordenar 5 productos (insignificante).

generarVentas, O(n)
- Crea 1.000.000 de ventas; el arreglo ocupa memoria proporcional a n.

clientesRecurrentes, O(n²)
- Comparaciones con 1.000.000 de ventas: n(n−1)/2 ≈ 499.999.500.000 (casi 500.000 millones).
- Medido con 100.000 ventas: 99,4 s.
- Proyección con 1.000.000: 99,4 s × 100 = 9.940 s ≈ 2 h 46 min.

Conclusión de la proyección: con 1.000.000 de ventas, todas las funciones O(n) siguen en el orden de millones de operaciones, mientras que `clientesRecurrentes` pasa a casi 500.000 millones y a unas 2 h 46 min.

----------------------------------------------------------------------------------------------------------------------------

## Riesgos

Criterio para ordenar: miro tres cosas, en este orden. Primero, cómo crece el tiempo cuando suben las ventas (O(n²) es mucho peor que O(n)). Segundo, cuánta memoria extra necesita (O(n) es peor que O(1)). Tercero, cuántas operaciones hace por venta (3n es peor que n). Donde dos funciones empatan en lo primero, decide lo siguiente.

Orden de mayor a menor riesgo:

1. clientesRecurrentes (riesgo alto)
- Tiempo O(n²) y espacio O(n). Con 100.000 ventas tardó 1 min 39,4 s y con 1.000.000 se proyecta en unas 2 h 46 min. Es la única que se vuelve inutilizable al crecer los datos.

2. totalCiudadCadena (riesgo medio-alto)
- Tiempo O(n) pero con ≈ 4n operaciones y 3 arreglos intermedios, es decir, memoria O(n).

3. totalVendidoM, unidadesVendidasM, ventasPorCiudadM y generarVentas (riesgo medio)
- Tiempo O(n) y memoria O(n): las versiones con filter + reduce crean un arreglo intermedio, y generarVentas guarda las n ventas que crea.

4. totalPorCiudad, unidadesPorProducto y topProductosPorValor (riesgo medio-bajo)
- Tiempo O(n) y memoria según el número de grupos (ciudades o productos), no según las ventas. Subirían de riesgo solo si aparecieran muchísimas ciudades o productos distintos.

5. ventaMayor, totalVendido, unidadesVendidas, ticketPromedio, ventasPorCiudad, ventasDelDia y totalCiudadUnaPasada (riesgo bajo)
- Tiempo O(n) y memoria O(1). Dentro del grupo, ventaMayor va primero (≈ 3n), después las de ≈ 2n y al final totalCiudadUnaPasada (≈ n).

6. primeraVenta, valorVenta y normalizar (riesgo mínimo)
- Tiempo y memoria O(1): no cambian aunque crezcan los datos.

Conclusión: el riesgo real está en clientesRecurrentes. Las demás crecen en línea recta y, con 1.000.000 de ventas, siguen en el orden de millones de operaciones.

----------------------------------------------------------------------------------------------------------------------------

## Plan de optimización

Función a mejorar: clientesRecurrentes, la de mayor riesgo (O(n²)).

¿Qué trabajo se repite?
- Para cada venta, la función vuelve a recorrer todas las ventas que vienen después, solo para ver si el mismo cliente aparece otra vez.
- Un cliente con varias compras se compara muchas veces contra las mismas ventas, y cada comparación empieza de cero, sin recordar lo que ya se vio.
- Además, `recurrentes.includes` recorre otra vez la lista de recurrentes para saber si el cliente ya estaba agregado.
- Resultado: n(n−1)/2 comparaciones. Con 10.000 ventas son 49.995.000 y con 100.000 ventas son casi 5.000 millones (99,4 s medidos).

¿Qué información se podría guardar para no buscarla de nuevo?
- Un contador por cliente: un objeto donde cada clave es el código del cliente y el valor es cuántas compras lleva (por ejemplo, C01: 2).
- Se recorrerían las ventas una sola vez. Por cada venta, se suma 1 al contador de su cliente, sin buscar nada más.
- Al final, los clientes recurrentes son los que tienen contador mayor que 1. Ya no hace falta `includes`, porque cada cliente aparece una sola vez como clave.

Costo esperado de la idea
- Tiempo: de O(n²) a O(n), una sola pasada. Con 100.000 ventas serían unas 100.000 visitas en vez de casi 5.000 millones de comparaciones; con 1.000.000, un millón en vez de casi 500.000 millones.
- Espacio: O(c), con c = clientes distintos (c ≤ n). Se gasta un poco de memoria a cambio de mucho tiempo.

Cómo se comprobaría que la mejora es correcta (cuando se implemente)
- Debe devolver ['C01','C02','C03'] con los 12 datos y [] con un arreglo vacío, igual que la versión actual.
- Debe dar la misma lista que la versión actual con generarVentas(10000).
- Se medirá con console.time y se comparará contra el tiempo de la versión O(n²).

Estado: solo propuesta, todavía no implementada.

----------------------------------------------------------------------------------------------------------------------------

Comparación del reporte: v0.1 vs v1.0

Qué se midió: el tiempo total de los cálculos del reporte (sin imprimir ni generar los datos) con `performance.now()` en `src/compararReporte.js`. Ambas versiones usan los mismos datos y los mismos cálculos; solo cambia la función de clientes recurrentes.

-v0.1: `clientesRecurrentes`, dos ciclos anidados, O(n²).
-v1.0: `clientesRecurrentesMap`, una sola pasada con Map, O(n).

| n       | v0.1 (ms) | v1.0 (ms) | Veces más rápida | Mismo resultado |
| 10.000  | 578       | 17        | 33               | OK              |
| 100.000 | 83.539    | 86        | 968              | OK              |

Análisis:
- De 10.000 a 100.000 ventas (n × 10), la v0.1 pasó de 578 ms a 83.539 ms: se multiplicó por ≈ 145. En O(n²) se esperan unas 100 veces; el exceso se debe a memoria y caché con listas grandes.
- La v1.0 pasó de 17 ms a 86 ms: se multiplicó por ≈ 5. En O(n) se esperan unas 10 veces; con tiempos tan cortos, la medición de 10.000 incluye el calentamiento de Node y queda inflada. Lo importante es que no se acerca a 100.
- Con 100.000 ventas la v1.0 es 968 veces más rápida que la v0.1, y la brecha crece con n.
- Ambas devuelven los mismos clientes recurrentes, así que la optimización no cambió el resultado.

Limitación: los tiempos varían entre ejecuciones (en una medición anterior, la v0.1 con 100.000 tardó 99,4 s). Por eso se compara la tendencia entre filas y no el valor exacto.