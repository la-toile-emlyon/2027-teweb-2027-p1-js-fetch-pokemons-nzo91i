// =====================================================
//  CODE FOURNI : tu n'as pas besoin de le modifier
// =====================================================

let pokemons;

const requetes = [];
for (let i = 1; i <= 151; i++) {
  requetes.push(
    fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then((res) => res.json()),
  );
}

Promise.all(requetes).then((resultats) => {
  pokemons = resultats.map((data) => ({
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    types: data.types.map((t) => t.type.name).join(", "),
    attack: data.stats[1].base_stat,
    ability: data.abilities[0].ability.name,
    height: data.height / 10,
    weight: data.weight / 10,
  }));

  afficherPokemons(pokemons);
});

// =====================================================
//  À TOI DE JOUER
// =====================================================

// Le conteneur qui accueille la liste (vérifie que l'id correspond à ton index.html)
const pokedex = document.getElementById("pokedex");

function afficherPokemons(pokemons) {
  // ÉTAPE 5 : on vide le conteneur pour éviter les doublons
  pokedex.innerHTML = "";

  // ÉTAPE 1
  console.log(pokemons);

  // ÉTAPES 2 et 3 : une carte par Pokémon
  pokemons.forEach((pokemon) => {
    // BONUS : l'étoile est jaune si le Pokémon est dans les favoris
    let classeFavori = "";
    if (getFavorites().includes(pokemon.id)) {
      classeFavori = "is-favorite";
    }

    // ÉTAPE 6 : le lien vers la page du Pokémon
    // (le bouton favori est HORS du lien, sinon un clic sur l'étoile ouvrirait la page)
    const carte = `<li class="card">
        <a href="pokemon.html?id=${pokemon.id}">
            <p class="card-id">#${pokemon.id}</p>
            <h2 class="card-title">${pokemon.name}</h2>
            <img class="card-image" src="${pokemon.image}" alt="${pokemon.name}">
            <p>Types : ${pokemon.types}</p>
            <p>Attaque : ${pokemon.attack}</p>
            <p>Capacité : ${pokemon.ability}</p>
        </a>
        <button class="favorite-btn ${classeFavori}" data-id="${pokemon.id}">★</button>
    </li>`;

    pokedex.innerHTML += carte;
  });

  // ÉTAPE 4 : les cartes existent, on active les boutons
  activerFavoris();
}

// ÉTAPE 4 : clic sur l'étoile
function activerFavoris() {
  const boutonsFavoris = document.querySelectorAll(".favorite-btn");

  boutonsFavoris.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      bouton.classList.toggle("is-favorite");

      // BONUS : sauvegarde dans le localStorage
      const idPokemon = Number(bouton.dataset.id);
      let favoris = getFavorites();

      if (favoris.includes(idPokemon)) {
        const position = favoris.indexOf(idPokemon);
        favoris.splice(position, 1);
      } else {
        favoris.push(idPokemon);
      }

      saveFavorites(favoris);
    });
  });
}

// ÉTAPE 5 : tri
document.getElementById("tri-id").addEventListener("click", () => {
  pokemons.sort((a, b) => a.id - b.id);
  afficherPokemons(pokemons);
});

document.getElementById("tri-nom").addEventListener("click", () => {
  pokemons.sort((a, b) => a.name.localeCompare(b.name));
  afficherPokemons(pokemons);
});

document.getElementById("tri-attaque").addEventListener("click", () => {
  pokemons.sort((a, b) => b.attack - a.attack);
  afficherPokemons(pokemons);
});

// BONUS : voir uniquement les favoris
const boutonFavoris = document.getElementById("voir-favoris");

boutonFavoris.addEventListener("click", function () {
  const favoris = getFavorites();
  const pokemonsFavoris = pokemons.filter((pokemon) =>
    favoris.includes(pokemon.id),
  );
  afficherPokemons(pokemonsFavoris);

  if (pokemonsFavoris.length === 0) {
    pokedex.innerHTML =
      '<li class="empty-message">Aucun favori pour le moment</li>';
  }
});

const boutonVoirTous = document.getElementById("voir-tous");

boutonVoirTous.addEventListener("click", function () {
  document.getElementById("tri-id").click();
});

// BONUS : montrer quel bouton est sélectionné
const boutons = document.querySelectorAll(
  ".sort-buttons button:not(#voir-tous)",
);

boutons.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    boutons.forEach((b) => b.classList.remove("active"));
    bouton.classList.add("active");

    // "Voir tous" n'est visible que si "Voir les favoris" est sélectionné
    if (bouton.id === "voir-favoris") {
      boutonVoirTous.hidden = false;
    } else {
      boutonVoirTous.hidden = true;
    }
  });
});