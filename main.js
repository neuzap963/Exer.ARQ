import { getPokemons, renderPokemons, setupModal } from "./exp.js";

const container = document.getElementById("container");

async function init() {
  const pokemons = await getPokemons();
  const modal = setupModal();

  renderPokemons(container, pokemons, (id, name, image) => {
    modal.open(id, name, image);
  });
}

init();