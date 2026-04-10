export async function getPokemons() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000");
  const data = await res.json();

  const pokemons = await Promise.all(
    data.results.map(async (pokemon) => {
      const detailRes = await fetch(pokemon.url);
      const details = await detailRes.json();

      return {
        id: details.id,
        name: details.name,
        image:
          details.sprites.other["official-artwork"].front_default ||
          details.sprites.front_default
      };
    })
  );

  return pokemons;
}

export function renderPokemons(container, pokemons, onClick) {
  container.innerHTML = pokemons
    .map(
      (pokemon) => `
        <div class="card" data-id="${pokemon.id}" data-name="${pokemon.name}" data-image="${pokemon.image}">
          <img src="${pokemon.image}" alt="${pokemon.name}">
          <p>${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</p>
        </div>
      `
    )
    .join("");

  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => {
      onClick(card.dataset.id, card.dataset.name, card.dataset.image);
    });
  });
}

export function setupModal() {
  const modal = document.getElementById("modal");
  const img = document.getElementById("modal-img");
  const close = document.getElementById("close");
  const name = document.getElementById("modal-name");

  function open(id, pokemonName, pokemonImage) {
    modal.classList.remove("hidden");
    img.src = pokemonImage;
    name.textContent =
      pokemonName.charAt(0).toUpperCase() + pokemonName.slice(1);
  }

  function closeModal() {
    modal.classList.add("hidden");
  }

  close.addEventListener("click", closeModal);

  return { open };
}