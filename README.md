# Pokédex — Primera Generación

## API Utilizada
**PokéAPI**  
URL: https://pokeapi.co/

## ¿Qué hace la página?

Carga los 151 Pokémon de la primera generación y los muestra en tarjetas con imagen oficial, número (#001–#151), tipos con sus colores reales, altura y peso. El select de tipos se genera automáticamente según los tipos encontrados — no está escrito a mano en el HTML.

## Cómo funciona por dentro

La carga es en dos pasos: primero se pide la lista general de 151 Pokémon, y luego se hace un fetch individual por cada uno, todos en paralelo usando `Promise.all` con un arreglo de promesas generado por `map()`. Esto es más complejo que pedir páginas, porque son 151 peticiones simultáneas.

Los tipos únicos se extraen combinando `map()`, `flat()` y `Set` para evitar duplicados, y se usan tanto para llenar el select como para asignar colores a los badges de cada tarjeta.

## Técnicas de JavaScript aplicadas

| Técnica | Cómo se usa |
|---|---|
| `async/await` | `fetchPokemon()` espera la lista y luego los 151 fetches |
| Funciones de flecha | Todas las funciones del archivo |
| Desestructuración | En `createCardHTML()` y al extraer `{ type }` de cada tipo anidado |
| `map()` | Genera las 151 promesas de fetch, limpia datos, crea HTML y badges de tipo |
| `forEach()` | Inserta tarjetas en el DOM y opciones en el select |
| `filter()` | Filtra Pokémon por tipo; usa `includes()` para cubrir tipos dobles |

## Estructura

```
├── index.html   # Estructura semántica HTML5
├── style.css    # Diseño oscuro estilo Pokédex (rojo, negro y dorado)
└── app.js       # Lógica completa de consumo, filtro y renderizado
```
