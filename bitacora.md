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

---------------------------------------------------------------------------------------------------------------------------

Predicciones:

| Función          | Complejidad | Si n × 10, las operaciones |
| `primeraVenta`   |    O(1)     |    × 1 (no cambian)        |
| `totalVendidoC`  |    O(n)     |    × 10                    |
| `ventaMayorC`    |    O(n)     |    × 10                    |
| `totalPorCiudadC`|    O(n)     |    × 10                    |

Las tres funciones con ciclo son O(n): un solo `for...of`, sin ciclos anidados. Las comparaciones por elemento son constantes (1 o 2), y las constantes no cambian la clase. La búsqueda `porCiudad[ciudad]` es O(1), así que no empeora el total. Si fuera O(n²), n × 10 daría × 100.

`primeraVenta` es O(1): devuelve `ventas[0]` por índice, sin recorrer la lista. Con n = 12, 120 o 1200 hace siempre 1 visita y 0 comparaciones, igual que la fila O(1) de la tabla (1, 1, 1). Con arreglo vacío devuelve `null`.

---------------------------------------------------------------------------------------------------------------------------

Medición real

│ (index) │ n      │ totalVendido │ ventaMayor │ totalPorCiudad │
├─────────┼────────┼──────────────┼────────────┼────────────────┤
│ 0       │ 100    │ 200          │ 300        │ 300            │
│ 1       │ 1000   │ 2000         │ 3000       │ 3000           │
│ 2       │ 10000  │ 20000        │ 30000      │ 30000          │
│ 3       │ 100000 │ 200000       │ 300000     │ 300000         │
└─────────┴────────┴──────────────┴────────────┴────────────────┘

Comparación con la predicción: predije que al multiplicar n por 10 las operaciones de las tres funciones se multiplicarían por 10 (O(n)). La medición lo confirma: la razón entre filas consecutivas es exactamente 10 en las tres columnas.

Detalle: `totalVendido` da 2n y las otras dos 3n porque hacen una comparación más por venta (`valor > valorMayor` y "¿la ciudad ya existe?"). Esa diferencia es una constante y no cambia la clase de complejidad.

---------------------------------------------------------------------------------------------------------------------------

Medición con función de complejidad constante

Agregué `primeraVentaC` (devuelve `ventas[0]`, O(1)) a `medir.js` y ejecuté `node src/medir.js`. Cada celda es visitas + comparaciones.

┌─────────┬────────┬──────────────┬────────────┬────────────────┬──────────────┐
│ (index) │ n      │ totalVendido │ ventaMayor │ totalPorCiudad │ primeraVenta │
├─────────┼────────┼──────────────┼────────────┼────────────────┼──────────────┤
│ 0       │ 100    │ 200          │ 300        │ 300            │ 1            │
│ 1       │ 1000   │ 2000         │ 3000       │ 3000           │ 1            │
│ 2       │ 10000  │ 20000        │ 30000      │ 30000          │ 1            │
│ 3       │ 100000 │ 200000       │ 300000     │ 300000         │ 1            │
└─────────┴────────┴──────────────┴────────────┴────────────────┴──────────────┘

Comparación con la predicción: predije que `primeraVenta` no cambiaría al crecer n (O(1)) y que las otras tres se multiplicarían por 10 con cada salto de n (O(n)). La medición lo confirma: `primeraVenta` se queda en 1 operación desde n = 100 hasta n = 100.000, mientras que las otras crecen 10 veces por cada salto de n.

Conclusión: acceder por índice cuesta lo mismo sin importar el tamaño de la lista; recorrerla cuesta proporcional a su tamaño.

----------------------------------------------------------------------------------------------------------------------------

Comparación de predicciones con resultados y clasificación

Predicción vs. medición

| Función           | Predicción (n × 10)          | Medición (n = 100 → 1.000 → 10.000 → 100.000) | ¿Coincide? |
| `primeraVentaC`   | Operaciones sin cambio (× 1) | 1 → 1 → 1 → 1                                 | Sí         |
| `totalVendidoC`   | × 10                         | 200 → 2.000 → 20.000 → 200.000                | Sí         |
| `ventaMayorC`     | × 10                         | 300 → 3.000 → 30.000 → 300.000                | Sí         |
| `totalPorCiudadC` | × 10                         | 300 → 3.000 → 30.000 → 300.000                | Sí         |

Clasificación

| Función           | Clase    | Razón entre filas (n × 10) |
| `primeraVentaC`   | O(1)     | × 1                        |
| `totalVendidoC`   | O(n)     | × 10                       |
| `ventaMayorC`     | O(n)     | × 10                       |
| `totalPorCiudadC` | O(n)     | × 10                       |

Ninguna función es O(n²).

Justificación

`primeraVentaC` → O(1).
-Código: solo hace `return ventas[0]`, un acceso por índice, sin ciclo.
-Números: 1 operación con n = 100 y con n = 100.000. El costo no depende de n.

`totalVendidoC` → O(n).
-Código: un solo `for...of` que visita cada venta una vez y hace una comparación (`cantidad > 0`) por venta.
-Números: 2n operaciones (n visitas + n comparaciones). Al pasar de 100 a 1.000 se multiplica por 10, no por 100.

`ventaMayorC` → O(n).
- Código: un solo `for...of`, sin ciclos anidados. Por venta hace como máximo dos comparaciones (`cantidad > 0` y `valor > valorMayor`), que son constantes.
- Números: 3n operaciones (n visitas + 2n comparaciones). La razón entre filas es exactamente 10.

`totalPorCiudadC` → O(n).
-Código: un solo `for...of`. Dentro del ciclo, `porCiudad[ciudad]` es una búsqueda directa por clave en un objeto, no un recorrido, así que cuenta como una comparación (O(1)).
-Números: 3n operaciones y razón 10 entre filas, igual que `ventaMayorC`.

Por qué no es O(n²)
Un O(n²) necesitaría un ciclo dentro de otro, por ejemplo recorrer toda la lista de ciudades por cada venta. Ninguna función lo tiene. Si lo fuera, de n = 100 a n = 1.000 las operaciones se multiplicarían por 100 (de 10.000 a 1.000.000 según la tabla de la sesión), y se multiplicaron por 10.

Las constantes no cambian la clase
`totalVendidoC` hace 2n y las otras dos 3n, pero 2n y 3n son O(n): la constante (2 o 3) no altera cómo crece el trabajo al aumentar n.

----------------------------------------------------------------------------------------------------------------------------

Traza de clientesRecurrentes con 5 ventas

Clientes: `[C01, C02, C01, C03, C02]`.

| Venta | Se compara con | Comparaciones |
| 0     | 1, 2, 3, 4     | 4             |
| 1     | 2, 3, 4        | 3             |
| 2     | 3, 4           | 2             |
| 3     | 4              | 1             |
| 4     | nadie          | 0             |
| Total |                | 10            |
 
Resultado: `['C01', 'C02']`.

Con n ventas
Comparaciones = 4 + 3 + 2 + 1 + 0 = n × (n − 1) ÷ 2. Con n = 5 da 10.
Si n se multiplica por 10, las comparaciones se multiplican por casi 100. Por eso la función es O(n²).

---------------------------------------------------------------------------------------------------------------------

Medición de tiempo de clientesRecurrentes

Medí con `console.time` y `console.timeEnd` en `src/tiempo.js`, usando `generarVentas(n)`.

| n      | Tiempo (ms) | Razón con la fila anterior |
| 1.000  | 31,787      | -                          |
| 2.000  | 30,904      | 0,97                       |
| 4.000  | 103,609     | 3,35                       |
| 8.000  | 394,701     | 3,81                       |
| 16.000 | 1.982       | 5,02                       |

Análisis: al duplicar n, el tiempo se multiplica por cerca de 4 (3,35 y 3,81 en las filas centrales), lo que es coherente con O(n²). Si el crecimiento fuera lineal, las razones estarían cerca de 2. Hay dos desviaciones: la fila de n = 1.000 salió inflada por el calentamiento de Node (la primera ejecución es más lenta), y la de n = 16.000 dio 5,02 por efectos de memoria y otros procesos del computador. El tiempo real depende de la máquina, por eso se analiza la razón y no el valor absoluto.

Relación con la traza: las comparaciones n(n−1)/2 se multiplican por casi 4 al duplicar n, y el tiempo siguió esa tendencia.

--------------------------------------------------------------------------------------------------------------------------

Análisis de la tabla de tiempos

¿Qué pasa con el tiempo cuando n se duplica? Se multiplica por aproximadamente 4. 
En mis mediciones: 
2.000 → 4.000 dio ×3,35, 
4.000 → 8.000 dio ×3,81 
8.000 → 16.000 dio ×5,02.

Relación con O(n²): `clientesRecurrentes` hace n(n−1)/2 comparaciones, que crece como n². Si n pasa a 2n, el trabajo pasa a (2n)² = 4n², o sea 4 veces más. Los tiempos medidos siguen esa tendencia, así que la función es O(n²). Con una función lineal las razones estarían cerca de 2, y aquí no lo están.

Consecuencia práctica: con n = 16.000 la función ya tarda cerca de 2 segundos. Si n se multiplicara por 10 otra vez, tardaría unas 100 veces más (varios minutos), lo que muestra por qué O(n²) no escala bien frente a una versión O(n) con objeto contador.

---------------------------------------------------------------------------------------------------------------------------

Estimación para n grandes

Tomé como base la medición de n = 16.000 (≈ 1,96 s) y la fórmula tiempo(n) ≈ tiempo(16.000) × (n / 16.000)², porque `clientesRecurrentes` es O(n²).

| n         | Cálculo                         | Estimación              |
| 100.000   | 1,98 s × 6,25² = 1,98 s × 39,06 | 77 s (rango 75-120 s)   |
| 1.000.000 | 1,98 s × 62,5² = 1,98 s × 3.906 | 7.742 s (≈ 2 h 9 min)   |

Decisión: la estimación de 100.000 es menor a dos minutos, así que la ejecuto. La de 1.000.000 no se ejecuta, porque tardaría más de dos horas.

Resultado real de n = 100.000: 1 min 39,4 s (99,4 s).

Comparación con la estimación: estimé 77 s (rango 75-120 s). El tiempo real estuvo dentro del rango, pero cerca de un 29 % por encima de la estimación puntual. La razón respecto a n = 16.000 fue 50,7 en lugar de 39,06, porque con listas grandes influyen la memoria caché y otros procesos. Aun así, el crecimiento es claramente cuadrático: una función lineal habría dado una razón de 6,25.

Estimación corregida para 1.000.000: tomando 100.000 como base, al multiplicar n por 10 el tiempo se multiplica por ~100: 99,4 s × 100 ≈ 9.940 s (≈ 2 h 46 min). No se ejecuta.

----------------------------------------------------------------------------------------------------------------------------

Costo oculto: `recurrentes.includes`

En `clientesRecurrentes`, la condición `ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)` esconde un tercer recorrido: `includes` revisa `recurrentes` elemento por elemento.

Cuándo se ejecuta: por el `&&`, solo cuando los dos clientes coinciden.

Peor caso:
-Todas las ventas del mismo cliente: hay unos n²/2 pares que coinciden, pero `recurrentes` tiene 1 elemento, así que cada `includes` cuesta 1. Total: O(n²).
-n/2 clientes con 2 ventas cada uno: `recurrentes` llega a n/2 elementos, pero `includes` solo se ejecuta unas n/2 veces. Total: del orden de n²/4, O(n²).
-k clientes con n/k ventas cada uno: unas n²/(2k) coincidencias × hasta k elementos = n²/2. Total: O(n²).

Conclusión: el costo oculto no cambia la clase: sigue siendo O(n²), no O(n³), porque `recurrentes` solo es largo cuando hay pocas coincidencias. Sí aumenta la constante, lo que explica en parte que los tiempos medidos crecieran algo más que ×4 al duplicar n.

----------------------------------------------------------------------------------------------------------------------------

Conclusión para la gerente: por qué el reporte se vuelve lento

Estimada gerente:
El reporte se vuelve lento cuando la cantidad de ventas crece, y hay una razón concreta: la parte que busca a los clientes que compran más de una vez.
Para saber si un cliente se repite, el programa compara cada venta con todas las demás. Con pocas ventas eso es rápido, pero el trabajo no crece al mismo ritmo que las ventas: crece mucho más rápido. Si las ventas se duplican, el trabajo se multiplica por cuatro. Si se multiplican por diez, el trabajo se multiplica por cien.

Lo medimos con ventas de prueba:

| Cantidad de ventas   | Tiempo aproximado               |
| 1.000                | menos de 0,1 segundos           |
| 16.000               | cerca de 2 segundos             |
| 100.000              | cerca de 1 minuto y 40 segundos |
| 1.000.000 (estimado) | cerca de 2 horas y 45 minutos   |

Es decir, para una tienda pequeña no se nota, pero a medida que el negocio crece, el reporte puede tardar minutos u horas.

Las demás partes del reporte (totales, ventas por ciudad, productos más vendidos) no tienen este problema: si las ventas se multiplican por diez, su tiempo también se multiplica solo por diez. Con 100.000 ventas siguen siendo prácticamente instantáneas.

Qué recomendamos: reescribir solo la parte de clientes que se repiten para que cuente las compras de cada cliente en una sola pasada, en lugar de comparar todas las ventas entre sí. Ese cambio mantiene el mismo resultado y haría que esa parte sea tan rápida como el resto, incluso con cientos de miles de ventas.

------------------------------------------------------------------------------------------------------------------------------------------------------------------

Recorridos, arreglos nuevos y Big O de las dos versiones

totalCiudadCadena
-Recorridos completos: 4 (`map`, `filter`, `map`, `reduce`).
-Arreglos nuevos: 3.
-El primer `map` crea un arreglo de tamaño n con copias de las ventas (ciudad normalizada).
-El `filter` crea un arreglo de tamaño k con las ventas de la ciudad (k ≤ n).
-El segundo `map` crea un arreglo de tamaño k con los valores.
-El `reduce` no crea arreglo: devuelve un número.
-Tiempo: O(n). Hace unas 4n operaciones en el peor caso, pero la constante no cambia la clase.
-Espacio: O(n). Las listas intermedias crecen con n (en el peor caso, unas 3n elementos).

totalCiudadUnaPasada
-Recorridos completos: 1 (`for...of`).
-Arreglos nuevos: 0. Solo usa variables simples (`total` y `buscada`).
-Tiempo: O(n). Hace n visitas.
-Espacio: O(1). La memoria extra no depende de n.

Conclusión
Las dos versiones dan el mismo resultado y crecen igual en tiempo (O(n)). La diferencia está en el espacio: la cadena guarda listas intermedias (O(n)) y la de una pasada no (O(1)). La cadena es más fácil de leer; la de una pasada gasta menos memoria.

-------------------------------------------------------------------------------------------------------------------------------------------------------------

Por qué ambas son O(n) en tiempo aunque una recorra cuatro veces

Lo que hace cada versión:
-`totalCiudadUnaPasada` recorre la lista 1 vez: hace del orden de n operaciones.
-`totalCiudadCadena` recorre la lista 4 veces (`map`, `filter`, `map`, `reduce`): en el peor caso hace del orden de 4n operaciones.

Regla de simplificación: se eliminan las constantes. En Big O no importa cuántas veces se multiplica n por un número fijo, sino cómo crece el trabajo cuando n crece. 4n se simplifica a n, porque el 4 es una constante que no depende de n.

Comprobación con números (si n se multiplica por 10):

| n       | Una pasada (n) | Cadena (4n) |
| 1.000   | 1.000          | 4.000       |
| 10.000  | 10.000         | 40.000      |
| 100.000 | 100.000        | 400.000     |

En las dos columnas, al multiplicar n por 10 el trabajo se multiplica por 10. La cadena siempre hace 4 veces más trabajo que la de una pasada, pero esa proporción nunca cambia: no crece con n. Por eso las dos pertenecen a la misma clase, O(n).

Sumar recorridos no cambia la clase: n + n + n + n = 4n, que sigue siendo O(n). Para pasar a otra clase tendría que haber un recorrido dentro de otro (n × n = n²), y aquí los recorridos van uno después de otro, no anidados.

Qué sí cambia: la constante hace que la cadena sea más lenta en la práctica (unas 4 veces más operaciones), pero Big O describe la forma del crecimiento, no el tiempo exacto.

--------------------------------------------------------------------------------------------------------------------------------------------------------------

Complejidad espacial del motor

Cuento solo la memoria extra, sin la lista de entrada.

O(1): memoria adicional constante
-`valorVenta`, `totalVendido`, `unidadesVendidas`, `ticketPromedio`, `ventasPorCiudad`, `totalCiudadUnaPasada`, `ventasDelDia`: solo usan acumuladores y variables simples.
-`ventaMayor`: guarda una referencia a la venta mayor (no la copia) y un número.
-Versiones instrumentadas: igual que las originales; el contador es un objeto de tamaño fijo.

Proporcional a los datos: O(n) en el peor caso
-`totalVendidoM`, `unidadesVendidasM`, `ventasPorCiudadM`: `filter` crea un arreglo de hasta n ventas.
-`totalCiudadCadena`: tres arreglos intermedios (tamaños n, k y k).
-`clientesRecurrentes`: `recurrentes` puede llegar a n/2 clientes.
-`generarVentas`: construye un arreglo de n ventas (memoria de salida).

Casos que dependen de los grupos
-`totalPorCiudad`: el objeto tiene una clave por ciudad distinta, no por venta. Espacio O(c), con c ≤ n. Con las 4 ciudades de este proyecto son 4 claves siempre, así que en la práctica es constante; en el peor caso teórico (cada venta en una ciudad distinta) sería O(n).
-`unidadesPorProducto`: igual, O(p) con p productos distintos (5 en este proyecto).
-`topProductosPorValor`: usa `porProducto` (p), `lista` (p), la copia `[...lista]` (p) y el resultado de `slice` (k). Espacio O(p), O(n) en el peor caso. La copia es el precio de no modificar el arreglo original. Su tiempo es O(n + p log p) por el `sort`.

Conclusión
Las funciones de un solo ciclo con acumuladores son O(1) en espacio. Las que crean arreglos intermedios o diccionarios dependen del tamaño de esas estructuras: O(n) si crecen con las ventas, O(c) o O(p) si crecen con el número de grupos distintos.

-----------------------------------------------------------------------------------------------------------------------------------------------------------------

Decisión: qué versión de totalCiudad queda en el motor

Decisión: el motor usa `totalCiudadUnaPasada`. `totalCiudadCadena` se conserva solo como referencia para verificar que ambas dan el mismo resultado.

Por recursos:
-Tiempo: ambas son O(n), pero la cadena hace unas 4n operaciones y la de una pasada n.
-Espacio: la cadena crea 3 arreglos intermedios (O(n)); la de una pasada usa memoria constante (O(1)).
-El motor puede procesar decenas de miles de ventas, donde la memoria extra sí importa.

Por legibilidad:
-La cadena se lee como una receta de cuatro pasos, y eso es una ventaja real.
-La de una pasada es igual de corta y sigue el mismo patrón (ciclo, condición, acumulador) que el resto del motor, así que la pérdida de claridad es pequeña.

Conclusión: la cadena gana poco en claridad y pierde bastante en recursos, por eso elijo la de una pasada.

-----------------------------------------------------------------------------------------------------------------------------------------------------------------

Método de la sesión aplicado a clientesRecurrentes

1. Entender el problema

Qué pide: devolver la lista de clientes que compraron más de una vez.

Entradas:
- Un arreglo `ventas`. Cada venta tiene id, fecha, cliente, producto, ciudad, cantidad y precio.
- Para este problema solo importa el campo `cliente`.

Salida:
- Un arreglo con los códigos de los clientes que aparecen en 2 o más ventas, sin repetir (por ejemplo ['C01','C02','C03']).

Restricciones:
- Un cliente con 3 compras debe aparecer una sola vez en el resultado.
- Con un arreglo vacío debe devolver [] (nunca null ni error).
- No debe modificar el arreglo `ventas` original.
- Debe seguir funcionando cuando n crece (10.000, 100.000 o más ventas).

2. Ejemplos con casos borde

Ejemplos verificados con mi código:
- Los 12 datos de datos.js: devuelve ['C01','C02','C03'].
- Arreglo vacío []: devuelve [].

Casos borde pensados (resultado esperado por razonamiento; los confirmo ejecutando la función):
- Una sola venta: no hay con quién comparar, devuelve [] (0 comparaciones).
- Dos ventas del mismo cliente: devuelve ese cliente una vez (1 comparación).
- Ningún cliente repetido: devuelve [].
- Un cliente con 3 compras: aparece una sola vez, no tres. Por eso la versión de fuerza bruta necesita `includes`.
- Todas las ventas del mismo cliente: devuelve ese cliente una sola vez.

3. Fuerza bruta

Idea: comparar cada venta con todas las que vienen después. Si dos tienen el mismo cliente y ese cliente aún no está en la lista de recurrentes, se agrega.

Pseudocódigo:
- recurrentes = []
- para cada venta i, de la primera a la última:
  - para cada venta j, desde i + 1 hasta la última:
    - si cliente de i es igual a cliente de j y recurrentes no incluye ese cliente: agregarlo
- devolver recurrentes

Complejidad:
- Tiempo: O(n²). Se hacen n(n−1)/2 comparaciones. Con 10.000 ventas son 49.995.000 y con 100.000 son casi 5.000 millones.
- Medido: n = 16000 tardó 1,957 s y n = 100000 tardó más de 1 min 37 s. Cada vez que n se duplica, el tiempo se multiplica por unos 4.
- `includes` recorre la lista de recurrentes, pero esa lista es corta, así que suma una constante y no cambia la clase O(n²).
- Espacio: O(n), por la lista de recurrentes (en el peor caso, la mitad de los clientes).

4. Idea de optimización

Qué trabajo se repite: cada venta vuelve a buscar a su cliente entre todas las siguientes, y cada búsqueda empieza de cero, sin recordar lo que ya se vio.

Qué guardar: un contador por cliente, en un objeto donde la clave es el código del cliente y el valor es cuántas compras lleva.

Pseudocódigo de la idea:
- contador = objeto vacío
- para cada venta, una sola vez: sumar 1 al contador de su cliente
- recurrentes = los clientes cuyo contador sea mayor que 1
- devolver recurrentes

Resultado esperado:
- Tiempo: O(n), una sola pasada (más recorrer los c clientes distintos al final, c ≤ n).
- Espacio: O(c), con c = clientes distintos.
- Ya no hace falta `includes`, porque cada cliente aparece una sola vez como clave del objeto.
- Los casos borde se resuelven igual: [] da [], una sola venta da [], y un cliente con 3 compras aparece una vez.

Estado: idea descrita, todavía no implementada.

---------------------------------------------------------------------------------------------------------------------------

Medición de las tres versiones de clientesRecurrentes

┌─────────┬────────┬───────────────┬──────────┬──────────┐
│ (index) │ n      │ Original (ms) │ Set (ms) │ Map (ms) │
├─────────┼────────┼───────────────┼──────────┼──────────┤
│ 0       │ 1000   │ 8.571         │ 0.343    │ 0.396    │
│ 1       │ 10000  │ 1206.027      │ 4.674    │ 7.296    │
│ 2       │ 100000 │ 'no medida'   │ 35.493   │ 49.531   │
└─────────┴────────┴───────────────┴──────────┴──────────┘

----------------------------------------------------------------------------------------------------------------------------

Intercambio entre tiempo y memoria

La versión original (dos ciclos) casi no usa memoria extra, solo la lista de recurrentes, pero gasta mucho tiempo: O(n²). Con 10.000 ventas tardó 859,459 ms.

Las versiones nuevas (Set y Map) guardan información para no volver a buscarla:
- Set: un Set de clientes ya vistos y otro de recurrentes.
- Map: un conteo de compras por cliente.

Ese guardado cuesta memoria: O(c), con c = clientes distintos (c ≤ n). En el peor caso, si cada venta es de un cliente distinto, la memoria crece igual que n.

A cambio, el tiempo baja de O(n²) a O(n): una sola pasada, y buscar en un Set o Map es casi instantáneo. Con 10.000 ventas, Set tardó 4,216 ms y Map 6,338 ms.

| Versión  | Tiempo | Memoria extra                               |
| Original | O(n²)  | O(n) en el peor caso (lista de recurrentes) |
| Set      | O(n)   | O(c): dos Sets                              |
| Map      | O(n)   | O(c): un Map con el conteo                  |

Conclusión: se gasta un poco de memoria para ahorrar mucho tiempo. Vale la pena porque la memoria extra crece en línea recta, mientras que el tiempo ahorrado crece con el cuadrado.

Diferencia entre Set y Map: el Map usa un solo contenedor y además guarda cuántas compras hizo cada cliente; el Set usa dos contenedores y solo dice quién es recurrente.

---------------------------------------------------------------------------------------------------------------------------

Clasificación de complejidad: comboRegaloMap, productoEstrellaPorCiudad y primerClienteUnico

comboRegaloMap
- Tiempo: O(n)
- Espacio: O(n)
- Justificación: un solo recorrido del catálogo; por cada producto hay un has y un set en el Map, que cuestan casi lo mismo sin importar el tamaño. El Map puede guardar hasta n precios.

productoEstrellaPorCiudad
- Tiempo: O(n)
- Espacio: O(c · p), con c ciudades y p productos distintos por ciudad (siempre ≤ n)
- Justificación: una pasada por las ventas para contar frecuencias, y luego se recorren los contadores, que son a lo sumo n. El desempate (gana el primer producto que apareció) no agrega recorridos.

primerClienteUnico
- Tiempo: O(n)
- Espacio: O(c), con c = clientes distintos (c ≤ n)
- Justificación: dos recorridos, uno para contar y otro para buscar (2n, que se simplifica a n). El Map guarda una clave por cliente, no por venta.

Comparación con la fuerza bruta
- comboRegalo por fuerza bruta: O(n²) en tiempo, O(1) en espacio. La versión con Map baja el tiempo a O(n) y a cambio usa O(n) de memoria.

--------------------------------------------------------------------------------------------------------------------------

Dibujo de las tres primeras posiciones de la ventana (k = 3)

Días: [3, 1, 4, 1, 5, 9, 2, 6]

Posición:     0   1   2   3   4   5   6   7
Días:         3   1   4   1   5   9   2   6

Ventana 1:   [3   1   4]                       total = 8
Ventana 2:       [1   4   1]                   total = 6
Ventana 3:           [4   1   5]               total = 10

Cómo se calcula cada total con la ventana deslizante:
- Ventana 1 (inicio 0): se suman los k días una sola vez: 3 + 1 + 4 = 8.
- Ventana 2 (inicio 1): entra el 1 (posición 3) y sale el 3 (posición 0): 8 + 1 − 3 = 6.
- Ventana 3 (inicio 2): entra el 5 (posición 4) y sale el 1 (posición 1): 6 + 5 − 1 = 10.

Cada paso hace solo una suma y una resta, sin volver a sumar los días que se repiten entre ventanas.

---------------------------------------------------------------------------------------------------------------------------

Clasificación de complejidad: mejorSemanaBruta, mejorSemana y parMasCercano

mejorSemanaBruta
- Tiempo: O(n · k)
- Espacio: O(1)
- Justificación: hay n − k + 1 bloques y cada uno suma k días desde cero. Si k es pequeño es casi lineal; si k crece hacia n/2 se acerca a O(n²). Solo usa índices y dos variables.

mejorSemana (ventana deslizante)
- Tiempo: O(n)
- Espacio: O(1)
- Justificación: k sumas para la primera ventana y n − k pasos de una suma y una resta cada uno, en total n, sin importar k. Solo guarda la suma actual, la mejor suma y el mejor inicio.

parMasCercano (dos punteros)
- Tiempo: O(n log n)
- Espacio: O(n)
- Justificación por partes:
  - Ordenar los precios con sort: O(n log n). Es el paso más costoso y por eso manda en el total.
  - Recorrido con dos punteros: O(n), porque cada paso mueve un puntero y entre los dos hacen a lo sumo n pasos.
  - Total: O(n log n) + O(n) = O(n log n), porque el término mayor es el que define la clase.
  - Espacio: la copia ordenada [...catalogo] ocupa O(n); el recorrido solo usa dos índices y dos variables (O(1)).
- Si los precios ya vinieran ordenados, no habría que ordenar y el costo sería O(n) en tiempo y O(1) en espacio.

Comparación
- Probar todos los pares (comboRegalo por fuerza bruta): O(n²) en tiempo.
- parMasCercano baja a O(n log n) gracias a que el orden permite descartar productos con los punteros.
- Con los 5 productos del catálogo la diferencia no se nota (10 pares contra 4 pasos); con un catálogo grande sí.

--------------------------------------------------------------------------------------------------------------------------

Cierre de la semana

Resumen por MiniReto

datos y exploración
- Construí `src/datos.js` con los 12 registros del Día 1 y `src/explorar.js` (cantidad, primero, último y `console.table`).
- Documenté el diccionario de datos y tres casos borde: ciudad escrita distinto (id 5), clientes repetidos y cantidad en cero (id 8).
- Subí el proyecto a GitHub (repositorio público).

funciones de análisis
- Escribí `src/analitica.js` con `valorVenta`, `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio` y `ventasPorCiudad`, usando `for...of`, contador, acumulador y máximo.
- Normalicé ciudades con `trim()` y `toLowerCase()`, y decidí qué devuelve cada función con arreglo vacío (`0` o `null`, nunca `NaN`).
- Documenté pseudocódigo, trazas manuales y comparación con el programa.
- Creé las versiones con métodos (`filter`, `reduce`), `verificar.js`, las agrupaciones (`totalPorCiudad`, `unidadesPorProducto`), `topProductosPorValor` (con `Object.entries`, `map` y copia con `...`) y `ventasDelDia`.

reporte y errores de Gerencia
- Construí `src/reporte.js`, con formato en pesos colombianos (`toLocaleString("es-CO")`), secciones alineadas y resumen de un día con ventas y otro sin ventas.
- Reproduje los dos errores de la gerente (Bogotá duplicada y `NaN` en un día sin ventas) en `src/errores.js` y los documenté con síntoma, entrada, hipótesis, prueba, causa y corrección.
- Escribí el README y la verificación final del reporte.

complejidad y medición
- Creé `src/generador.js` (`generarVentas(n)`) y las versiones instrumentadas con contador pasado por referencia (`instrumentadas.js`).
- Escribí mis predicciones antes de medir y las comparé con `medir.js`: `primeraVenta` es O(1) y las demás son O(n).
- Analicé `clientesRecurrentes` (O(n²)): traza con 5 ventas (n(n−1)/2), tiempos con `console.time` y proyección. Con 100.000 ventas tardó entre 83 y 99 segundos; con 1.000.000 se proyecta en unas 2 horas 46 minutos.
- Expliqué el costo oculto de `includes` y escribí una conclusión para la gerente sin tecnicismos.
- Comparé `totalCiudadCadena` y `totalCiudadUnaPasada` (recorridos, arreglos intermedios, tiempo y espacio) y decidí dejar la de una pasada.
- Clasifiqué la complejidad espacial de todo el motor y creé `RENDIMIENTO.md` con tabla, proyección, riesgos y plan de optimización.

optimización y producto
- Implementé las versiones rápidas en `src/optimizadas.js`: `clientesRecurrentesSet`, `clientesRecurrentesMap`, `productoEstrellaPorCiudad`, `primerClienteUnico` y `mejorSemana` (ventana deslizante).
- Actualicé `reporte.js` con secciones nuevas (clientes recurrentes, producto estrella por ciudad, combo de regalo, cliente para cupón, mejor semana) y la opción `node src/reporte.js [n]`.
- Medí el reporte v0.1 contra el v1.0.
- Actualicé `RENDIMIENTO.md` y convertí el README en documentación del producto.
- `src/catalogo.js`: (completa aquí qué contiene: `comboRegalo`, `comboRegaloMap`, `parMasCercano`).

Estrategia de resolución por optimización

Antes de optimizar seguí siempre el mismo método: medir, encontrar qué trabajo se repite, guardar esa información y comprobar que el resultado no cambió.

Clientes recurrentes: de O(n²) a O(n)
-Problema: cada venta se comparaba con todas las siguientes, y `includes` volvía a recorrer la lista.
-Estrategia:  guardar lo ya visto. Un `Set` (`vistos`) o un `Map` con el conteo de compras por cliente; se recorre una sola vez.
-Costo: O(n) en tiempo y O(c) en memoria (c = clientes distintos).
-Evidencia: reporte completo con 100.000 ventas: 83.539 ms contra 86 ms (968 veces más rápido). Mismo resultado (OK).

Total por ciudad: de cadena a una pasada
-Problema: la cadena hacía 4 recorridos y creaba 3 arreglos intermedios.
-Estrategia: fusionar los pasos en un solo ciclo con un acumulador.
-Costo: ambas son O(n) en tiempo; el espacio baja de O(n) a O(1).
-Evidencia: mismo valor con 10.000 ventas en las cuatro ciudades.
-Decisión: el motor usa la de una pasada; la cadena queda como referencia, más fácil de leer.

Mejor semana: de fuerza bruta a ventana deslizante
-Problema: `mejorSemanaBruta` recalcula la suma de k días en cada posición: O(n·k).
-Estrategia: reutilizar la suma anterior, sumando el día que entra y restando el que sale.
-Costo: O(n) en tiempo y O(1) en espacio, sin importar k.
-Evidencia: misma respuesta en los datos del Día 1 (565.000 con k = 3); con k grande, la ventana tarda mucho menos.

Producto estrella y cliente para cupón: agrupar con Map
-Problema: buscar el producto más vendido por ciudad o el primer cliente de una sola compra exigiría recorrer repetidamente.
-Estrategia: contar en una pasada con `Map` y luego elegir el máximo, o el primer cliente cuyo conteo sea 1.
-Costo: O(n) en tiempo; espacio O(c·p) y O(c).

Combo de regalo y par más cercano (completa tú)
- Problema, estrategia y costo según lo que haga tu código en `catalogo.js`.

Lo que aprendí:

- Big O describe cómo crece el trabajo, no el tiempo exacto: las constantes (4n, 2n) se eliminan.
- Un ciclo dentro de otro es la señal de alerta (O(n²)); recorridos uno después de otro suman, no multiplican.
- Guardar lo ya visto (Set, Map, suma anterior) cambia la clase de complejidad a cambio de algo de memoria.
- Toda optimización se valida con el mismo resultado en datos pequeños y grandes, antes de medir.
- Las predicciones previas ayudan a detectar desviaciones: los tiempos reales crecen algo más que el modelo con listas grandes (memoria y caché).