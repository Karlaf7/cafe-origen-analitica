Café Origen · Motor de analítica de ventas

Motor en Node.js que analiza las ventas de una tienda de café y genera un informe con indicadores, productos estrella, clientes recurrentes y recomendaciones. Funciona con los 12 registros reales del Día 1 o con cualquier cantidad de ventas generadas al azar, y está medido y optimizado para seguir rápido con cientos de miles de ventas.

Requisitos

- Node.js (versión LTS)
- Una terminal (por ejemplo, la integrada de VS Code)

No necesita instalar dependencias.

Cómo ejecutarlo

Desde la raíz del proyecto:

    node src/reporte.js              # informe con los datos reales del Día 1
    node src/reporte.js 100000       # informe con 100.000 ventas generadas
    node src/explorar.js             # explora los datos (cantidad, primero, último, tabla)
    node src/verificar.js            # compara cada versión con ciclo contra su versión con métodos
    node src/errores.js              # reproduce los dos errores reportados por Gerencia
    node src/medir.js                # cuenta operaciones con n = 100 a 100.000
    node src/tiempo.js               # mide tiempos con console.time
    node src/compararReporte.js      # compara el reporte v0.1 (lento) con el v1.0 (rápido)

Aviso: `compararReporte.js` y `tiempo.js` con 100.000 ventas tardan cerca de 2 minutos, por la versión lenta de clientes recurrentes.

Preguntas que responde

Resumen general
- ¿Cuánto dinero se vendió en total y cuántas unidades?
- ¿Cuál es el ticket promedio por venta?
- ¿Cuál fue la venta de mayor valor?

Por ciudad y producto
- ¿Cuánto vendió cada ciudad?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Cuáles son los tres productos que más dinero generan?
- ¿Cuál es el producto estrella de cada ciudad?

Clientes y recomendaciones
- ¿Qué clientes compran más de una vez?
- ¿A qué cliente conviene ofrecerle un cupón?
- ¿Qué combo de regalo se puede sugerir?
- ¿Cuál es la mejor semana de ventas?

Por día
- ¿Cómo le fue a un día concreto, con ventas o sin ellas?

Estructura del proyecto

- `src/datos.js`: los 12 registros reales del Día 1.
- `src/generador.js`: `generarVentas(n)`, crea n ventas aleatorias con la misma estructura.
- `src/analitica.js`: funciones del motor (totales, ciudades, productos, top, día), con ciclos `for...of` y con métodos de arreglo.
- `src/optimizadas.js`: versiones rápidas (Set, Map, ventana deslizante) de recurrentes, producto estrella, cliente único y mejor semana.
- `src/catalogo.js`: funciones de combo de regalo y par más cercano **(revisa: confirma su contenido)**.
- `src/recurrente.js`: versión original O(n²) de clientes recurrentes, usada como referencia.
- `src/totalCiudad.js`: total por ciudad en cadena (`map`/`filter`/`reduce`) y en una pasada.
- `src/instrumentadas.js`: versiones con contador de visitas y comparaciones.
- `src/reporte.js`: informe final con formato en pesos colombianos.
- `src/explorar.js`, `src/verificar.js`, `src/errores.js`, `src/pruebas.js`: exploración y verificación.
- `src/medir.js`, `src/medirOptimizadas.js`, `src/tiempo.js`, `src/compararReporte.js`: mediciones de rendimiento.
- `bitacora.md`: diccionario de datos, casos borde, pseudocódigo, trazas, errores y decisiones.
- `RENDIMIENTO.md`: complejidad de tiempo y espacio de cada función, proyección, riesgos y plan de optimización.

Decisiones importantes

- Las ventas con `cantidad = 0` no cuentan en ningún indicador.
- Los nombres de ciudad se normalizan (`trim()` y `toLowerCase()`): "Bogotá" y "Bogotá " son el mismo grupo.
- Con datos vacíos, las funciones devuelven `0`, `null`, `[]` o `{}`; nunca `NaN`.
- Producto estrella cuenta ventas (transacciones), no unidades.
- El reporte usa la versión de una pasada de clientes recurrentes: con 100.000 ventas tarda 86 ms contra 83.539 ms de la original.

Más detalle

- Decisiones y pruebas: `bitacora.md`.
- Complejidad y mediciones: `RENDIMIENTO.md`.