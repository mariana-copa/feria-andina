# Comparativa M1 · calcularTotal

## Herramientas usadas
- Herramienta A: Codex
- Herramienta B: Antigravity

## Comparación
| Criterio                             | Codex | Antigravity|
|---|---|---|
| Tiempo hasta una versión aceptable   | 1 min   |   3 min   |
| Correcciones necesarias              | ninguna en la estructura base| ninguna en la estructura base |
| Tests (¿pasan? ¿cubren casos borde?) |Si pasan, no cubre casos borde| Si pasan, no cubre casos borde|
| Fidelidad a AGENTS.md                | 100 %   |   100%    |

## Qué acepté, qué corregí y por qué
- Acepte la estructura base generada por el agente 

- No acepte la instalacion de librerias y la generación del entorno porque preferi hacerlo manualmente, esto es debido porque quise aplicar lo de no gastar tokens en algo que no me lleva mucho tiempo 
### evidencia
![Codex](imagenes/consulta-codex.png)

- corregi la estructura base realizando un excepcion para precios negativos, porque si no se tomaba restarian al total del carrito
### evidencia
![Codex](imagenes/correccion-codex.png)

## Un caso borde que el prompt no contemplaba

No contemplaba que el precio sea negativo, lo corregi.

## Para qué tarea usaría cada herramienta

Para generar las pruebas usaría a Codex por su velocidad y para la realización del código a Antigravity porque realiza verificaciones previas de tipado.
### evidencia
![Antigravity](imagenes/tipado-antigravity.png)
