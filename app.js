// Referencias a los elementos del DOM
const container = document.getElementById("cards-container");
const typeFilter = document.getElementById("type-filter");
const counter    = document.getElementById("counter");

// Arreglo global con todos los Pokémon procesados
let allPokemon = [];

// Colores por tipo para los badges y la franja de cada tarjeta
const typeColors = {
  fire: "#f08030",    water: "#6890f0",  grass: "#78c850",  electric: "#f8d030",
  psychic: "#f85888", ice: "#98d8d8",    dragon: "#7038f8", dark: "#705848",
  fairy: "#ee99ac",   normal: "#a8a878", fighting: "#c03028", flying: "#a890f0",
  poison: "#a040a0",  ground: "#e0c068", rock: "#b8a038",   bug: "#a8b820",
  ghost: "#705898",   steel: "#b8b8d0",
};

// Consume la API: primero obtiene la lista de 151 Pokémon, luego
// hace fetch de cada uno en paralelo con Promise.all
const fetchPokemon = async () => {
  try {
    const res  = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
    const data = await res.json();

    // map() convierte cada entrada en un fetch individual; Promise.all los ejecuta todos a la vez
    const results = await Promise.all(data.results.map((p) => fetch(p.url).then((r) => r.json())));

    // map() con desestructuración: extrae solo los campos necesarios de cada Pokémon
    allPokemon = results.map(({ id, name, types, height, weight, sprites }) => ({
      id, name, height, weight,
      types:  types.map(({ type }) => type.name), // extrae solo el nombre de cada tipo
      image:  sprites.front_default,
    }));

    populateTypeFilter();
    renderCards(allPokemon);
  } catch (error) {
    container.innerHTML = `<div class="empty-state"><p>⚠️ Error: ${error.message}</p></div>`;
  }
};

// Rellena el select con los tipos únicos encontrados entre todos los Pokémon
const populateTypeFilter = () => {
  // flat() aplana el arreglo de arreglos de tipos; Set elimina duplicados
  const types = [...new Set(allPokemon.map((p) => p.types).flat())].sort();

  // forEach() agrega una opción al select por cada tipo único
  types.forEach((type) => {
    const opt = document.createElement("option");
    opt.value = type;
    opt.textContent = type.charAt(0).toUpperCase() + type.slice(1);
    typeFilter.appendChild(opt);
  });
};

// Recibe un Pokémon (desestructurado) y devuelve el HTML de su tarjeta
const createCardHTML = ({ id, name, types, height, weight, image }) => {
  const mainColor  = typeColors[types[0]] || "#555";
  // map() genera el badge HTML de cada tipo con su color
  const typeBadges = types.map((t) => `<span class="type-badge" style="background:${typeColors[t] || "#555"}">${t}</span>`).join("");

  return `
    <article class="card">
      <div class="card-banner" style="background:${mainColor}"></div>
      <div class="card-img-wrap">
        <img src="${image}" alt="${name}" loading="lazy" />
      </div>
      <span class="card-number">#${String(id).padStart(3, "0")}</span>
      <h2 class="card-name">${name}</h2>
      <div class="card-types">${typeBadges}</div>
      <div class="card-stats">
        <div class="stat"><span class="stat-label">Altura</span><span class="stat-value">${(height / 10).toFixed(1)} m</span></div>
        <div class="stat"><span class="stat-label">Peso</span><span class="stat-value">${(weight / 10).toFixed(1)} kg</span></div>
      </div>
    </article>`;
};

// Limpia el contenedor y renderiza las tarjetas recibidas
const renderCards = (pokemon) => {
  counter.innerHTML = `Mostrando <span>${pokemon.length}</span> Pokémon`;

  if (pokemon.length === 0) {
    container.innerHTML = `<div class="empty-state"><p>🔍 Sin resultados para ese tipo.</p></div>`;
    return;
  }

  container.innerHTML = "";

  // map() genera el HTML de cada tarjeta; forEach() lo inserta en el DOM
  pokemon.map(createCardHTML).forEach((html) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    container.appendChild(div.firstElementChild);
  });
};

// Filtra por tipo con filter(): includes() permite que Pokémon de tipo doble también aparezcan
const applyFilter = () => {
  const val = typeFilter.value;
  renderCards(val ? allPokemon.filter((p) => p.types.includes(val)) : allPokemon);
};

// Escucha cambios en el select y aplica el filtro
typeFilter.addEventListener("change", applyFilter);

// Punto de entrada: inicia la carga al abrir la página
fetchPokemon();