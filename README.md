# Alvernia · Registro de resultados de laboratorio

Proyecto personal en JavaScript para registrar y consultar resultados de laboratorio desde dos aplicaciones de consola conectadas a un servidor central.

## Arquitectura · Cliente-servidor TCP

Alvernia usa **Node.js** y el módulo integrado `net` para establecer conexiones TCP. Cada cliente captura los valores mediante `readline` y envía solicitudes en JSON. El servidor concentra los registros en memoria.

```mermaid
flowchart LR
    Q["Cliente de química"] -->|"TCP · localhost"| S["Servidor central"]
    B["Cliente de biología"] -->|"TCP · localhost"| S
    S --> M["Registros en memoria"]
```

- **Registro.** Un cliente envía el laboratorio, parámetro, valor y unidad. El servidor agrega la hora y devuelve una confirmación.
- **Consulta.** Cualquiera de los clientes puede solicitar el listado consolidado. El servidor responde con los resultados en JSON.
- **Almacenamiento.** Los resultados se mantienen durante la ejecución del proceso y se pierden al reiniciarlo.

| Archivo | Responsabilidad |
| --- | --- |
| [`servidor.js`](servidor.js) | Recibe las solicitudes y administra el listado consolidado. |
| [`quimica.js`](quimica.js) | Captura pH, conductividad y densidad. |
| [`biologia.js`](biologia.js) | Captura recuentos de coliformes, E. coli y hongos. |

Los procesos están configurados para comunicarse en `127.0.0.1`. En el código publicado, el servidor escucha en el puerto `5001` y los clientes apuntan al `5000`. El intercambio requiere que usen el mismo puerto.

## Uso del proyecto

Este repositorio público presenta un proyecto personal. Para reutilizar o redistribuir el código, consulta primero con el autor.
