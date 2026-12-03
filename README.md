# Alvernia · Registro de resultados de laboratorio

Aplicación de consola en JavaScript para registrar y consultar resultados de dos laboratorios en un servidor central. Los clientes se comunican con el servidor mediante TCP y envían mensajes JSON.

| Archivo | Función |
| --- | --- |
| `servidor.js` | Recibe los registros, añade la hora y devuelve el listado consolidado. |
| `quimica.js` | Captura pH, conductividad y densidad. |
| `biologia.js` | Captura recuentos de coliformes, E. coli y hongos. |

## Ejecutar en local

Se requiere Node.js. El proyecto usa los módulos integrados `net` y `readline`.

1. En `servidor.js`, ajusta `PUERTO` a `5000` para esta prueba. El servidor escucha en 5001 en el código publicado y ambos clientes se conectan a 5000.
2. Inicia el servidor desde la raíz con `node servidor.js`.
3. En terminales separadas, ejecuta `node quimica.js` y `node biologia.js`.
4. Registra un resultado de ejemplo y elige la opción **Ver todos los resultados** desde cualquiera de los clientes.

Los resultados se guardan en memoria y se pierden al reiniciar el servidor. La conexión se limita a `127.0.0.1`.
