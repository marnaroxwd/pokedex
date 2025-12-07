"use strict";

/* =========================================================
   VARIABLES & CONSTANTES
   ========================================================= */

const pokemonInput = document.querySelector("#research__pokemon");
const pokemonBtn = document.querySelector(".research__pokemon-btn");

const previousBtn = document.querySelector(".previous");
const nextBtn = document.querySelector(".next");

const grid = document.querySelector(".grid");
let pokemonSideDetails = document.querySelector(".pokemon__details");

const closeBtn = document.querySelector(".btn__close");

const paginationList = document.querySelector(".pagination");

const limit = 20;
let offset = 0;

let url =
    "https://pokeapi.co/api/v2/pokemon/?offset=" +
    offset +
    "&limit=" +
    limit;

const colorTab = [
    "black", "red", "blue", "brown", "gray",
    "green", "pink", "purple", "white", "yellow"
];


const pokemonCache = {};
const pokemonColors = {};


/* =========================================================
   FONCTION : Récupérer la liste des pokémons
   ========================================================= */

async function recupereListePokemon() {

    const response = await fetch(url);

    if (response.ok) {
        const data = await response.json();
        //const countPokemons = data.count;

        // for (let i = 0; i < countPokemons/limit; i++) {
        //     const elPagination = document.createElement("li");
        //     const paginationBtn = document.createElement("button");
        //     paginationBtn.textContent = i+1;
        //     elPagination.classList.add("pagination__el");
        //     paginationList.appendChild(elPagination);
        //     elPagination.appendChild(paginationBtn);
        //
        //     paginationBtn.addEventListener("click", () => {
        //         offset = i * limit;
        //         while (grid.firstChild) grid.removeChild(grid.firstChild);
        //         url = "https://pokeapi.co/api/v2/pokemon/?offset=" + offset + "&limit=" + limit;
        //         recupereListePokemon();
        //     });
        //}
        for (const pokemons of data.results) {

            const pokeResponse = await fetch(pokemons.url);
            const pokeData = await pokeResponse.json();

            // 🔥 On stocke ici toutes les données du Pokémon
            pokemonCache[pokeData.name] = pokeData;

            /* ----- Création des éléments ------ */

            const cardNode = document.createElement("div");
            const nomNode = document.createElement("h2");
            const imageNode = document.createElement("img");
            const typesList = document.createElement("ul");
            const btnNode = document.createElement("button");

            /* ----- Ajout des classes ------ */

            cardNode.classList.add("card");
            imageNode.classList.add("card__image");
            typesList.classList.add("card__types");
            btnNode.classList.add("card__btn");

            /* ----- Insertion dans la grid ------ */

            grid.appendChild(cardNode);

            /* ----- Remplissage contenu ------ */

            nomNode.textContent = pokeData.name;
            imageNode.src = pokeData.sprites.other["official-artwork"].front_default;
            btnNode.textContent = "Détails";

            /* ----- Append final ------ */

            cardNode.appendChild(nomNode);
            cardNode.appendChild(imageNode);
            cardNode.appendChild(typesList);

            /* ----- Ajout types ------ */

            pokeData.types.forEach(typeInfo => {
                const typesEl = document.createElement("li");
                typesEl.classList.add("card__types-el");
                typesEl.textContent = typeInfo.type.name;
                typesList.appendChild(typesEl);
            });

            /* ----- Couleur de la carte ------ */
            await colorPokemonCard(pokeData.name, cardNode);

            /* ----- Gestion du bouton détail ------ */

            btnNode.id = pokeData.name;

            btnNode.addEventListener("click", (e) => {
                e.stopPropagation();
                pokemonSideDetails.classList.add("details__active");


                colorPokemon(pokeData.name);
                showPokemonDetails(pokeData.name);
            });

            cardNode.appendChild(btnNode);
        }
    }
}


/* =========================================================
   FONCTION : Couleur Species (stockée)
   ========================================================= */

async function colorPokemonCard(id, cardNode) {

    const response = await fetch("https://pokeapi.co/api/v2/pokemon-species/" + id);

    if (response.ok) {
        const data = await response.json();
        const couleur = data.color.name;

        // stock la couleur pour réutilisation dans la modal
        pokemonColors[id] = couleur;

        // Application sur la carte
        cardNode.classList.add(couleur+"__blur");
    }
}


/* =========================================================
   FONCTION :
   ========================================================= */

function colorPokemon(id) {

    const couleur = pokemonColors[id];
    if (!couleur) return;

    pokemonSideDetails.classList.remove(...colorTab);
    pokemonSideDetails.classList.add(couleur);
}


/* =========================================================
   FONCTION : Afficher les détails
   ========================================================= */

function showPokemonDetails(id) {

    const detailsData = pokemonCache[id];

    if (!detailsData) return;

    /* ----- Nettoyer sauf close ------ */
    while (pokemonSideDetails.lastChild !== closeBtn) {
        pokemonSideDetails.removeChild(pokemonSideDetails.lastChild);
    }

    /* ----- Création des éléments ------ */

    const detailsList = document.createElement("ul");
    const abilitiesList = document.createElement("ul");
    const detailsImage = document.createElement("img");
    const heightNode = document.createElement("li");
    const weightNode = document.createElement("li");

    /* ----- Ajout des classes ------ */

    detailsImage.classList.add("details__image");
    detailsList.classList.add("details__list");
    abilitiesList.classList.add("abilities__list");
    heightNode.classList.add("details__height");
    weightNode.classList.add("details__weight");

    /* ----- Remplissage contenu ------ */

    detailsImage.src = detailsData.sprites.other.showdown.front_default;

    weightNode.textContent = detailsData.weight;
    heightNode.textContent = detailsData.height;

    /* ----- Inject HTML ------ */

    pokemonSideDetails.appendChild(detailsImage);
    pokemonSideDetails.appendChild(detailsList);
    detailsList.appendChild(heightNode);
    detailsList.appendChild(weightNode);
    pokemonSideDetails.appendChild(abilitiesList);

    /* ----- Abilities ------ */

    detailsData.abilities.forEach((ab) => {
        const abilitiesEl = document.createElement("li");
        abilitiesEl.classList.add("abilities__el");
        abilitiesEl.textContent = ab.ability.name;
        abilitiesList.appendChild(abilitiesEl);
    });

    /* ----- Stats ------ */

    detailsData.stats.forEach((st) => {
        const statsEl = document.createElement("li");
        statsEl.classList.add("stats__el");
        statsEl.textContent = st.base_stat + " " + st.stat.name;
        abilitiesList.appendChild(statsEl);
    });
}


/* =========================================================
   FERMETURE DU PANNEAU
   ========================================================= */

function closeModal (){
    while (pokemonSideDetails.lastChild !== closeBtn) {
        pokemonSideDetails.removeChild(pokemonSideDetails.lastChild);
    }
    pokemonSideDetails.classList.remove("details__active");
}

closeBtn.addEventListener("click", () => closeModal());
window.addEventListener("keydown", () => closeModal());
document.addEventListener("click", (e) => {

    if (pokemonSideDetails.classList.contains("details__active") &&
        !pokemonSideDetails.contains(e.target)) {
        closeModal();
    }
});


/* =========================================================
   PAGINATION
   ========================================================= */

nextBtn.addEventListener("click", () => {

    while (grid.firstChild) grid.removeChild(grid.firstChild);

    offset += 20;

    url = "https://pokeapi.co/api/v2/pokemon/?offset=" + offset + "&limit=" + limit;

    recupereListePokemon();
});

previousBtn.addEventListener("click", () => {

    if (offset >= 20) {

        while (grid.firstChild) grid.removeChild(grid.firstChild);

        offset -= 20;

        url = "https://pokeapi.co/api/v2/pokemon/?offset=" + offset + "&limit=" + limit;

        recupereListePokemon();
    }
});


/* =========================================================
   Lancement
   ========================================================= */

recupereListePokemon();
