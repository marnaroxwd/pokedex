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

let detailsImage = document.querySelector(".details__image");
const closeBtn = document.querySelector(".btn__close");

let cardNode = document.querySelector(".card");
let nomNode = document.querySelector(".card__name");
let heightNode = document.querySelector(".details__height");
let weightNode = document.querySelector(".details__weight");
let typesList = document.querySelector(".card__types");
let imageNode = document.querySelector(".card__image");
let detailsList = document.querySelector(".details__list");
let color = document.querySelector(".color");

let statsList = document.querySelector(".stats__list");
let statsEl = document.querySelector(".stats__el");

let abilitiesList = document.querySelector(".abilities__list");
let abilitiesEl = document.querySelector(".abilities__el");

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

/* =========================================================
   FONCTION : Récupérer la liste des pokémons
   ========================================================= */

async function recupereListePokemon() {

    const response = await fetch(url);

    if (response.ok) {
        const data = await response.json();

        for (const pokemons of data.results) {

            const pokeResponse = await fetch(pokemons.url);
            const pokeData = await pokeResponse.json();


            /* ----- Création des éléments ------ */

            cardNode = document.createElement("div");
            nomNode = document.createElement("h2");
            imageNode = document.createElement("img");
            typesList = document.createElement("ul");

            /* ----- Ajout des classes ------ */

            cardNode.classList.add("card");
            imageNode.classList.add("card__image");
            typesList.classList.add("card__types");

            /* ----- Bouton détails ------ */

            let btnNode = document.createElement("button");
            btnNode.classList.add("card__btn");


            /* ----- Insertion dans la grid ------ */

            grid.appendChild(cardNode);

            /* ----- Remplissage contenu ------ */

            nomNode.textContent = pokeData.name;
            imageNode.src =
                pokeData.sprites.other["official-artwork"].front_default;
            btnNode.textContent = "Détails";


            /* ----- Append final sur la carte ------ */

            cardNode.appendChild(nomNode);
            cardNode.appendChild(imageNode);
            cardNode.appendChild(typesList);


            /* ----- Ajout types ------ */

            for (let n = 0; n < pokeData.types.length; n++) {
                let typesEl = document.createElement("li");
                typesEl.classList.add("cardNode__types-el");

                typesEl.textContent = pokeData.types[n].type.name;
                typesList.appendChild(typesEl);
            }


            /* ----- Gestion du bouton détail ------ */

            btnNode.id = pokeData.name;

            btnNode.addEventListener("click", (e) => {
                e.stopPropagation(); //empêche l'écouteur d'évènement de remonter jusqu'à document ou window, car les event remonte jusqu'au parent les plus haut, et j'empêche que l'evenement se produise là bas pour pouvoir fermer ma modale quand je clique en dehors de la fenêtre
                pokemonSideDetails.classList.add("details__active");
                colorPokemon(btnNode.id);
                showPokemonDetails(btnNode.id);
            });

            cardNode.appendChild(btnNode);
        }
    }
}

recupereListePokemon();


/* =========================================================
   FONCTION : Appliquer la couleur selon le species
   ========================================================= */

async function colorPokemon(id) {

    const colorResponse = await fetch(
        "https://pokeapi.co/api/v2/pokemon-species/" + id
    );

    if (colorResponse.ok) {
        const colorData = await colorResponse.json();

        color = document.createElement("div");
        color.textContent = colorData.color.name;

        pokemonSideDetails.classList.remove(...colorTab);
        pokemonSideDetails.classList.add(color.textContent);
    }
}


/* =========================================================
   FONCTION : Afficher les détails d'un Pokémon
   ========================================================= */

async function showPokemonDetails(id) {

    const detailsResponse = await fetch(
        "https://pokeapi.co/api/v2/pokemon/" + id
    );

    if (detailsResponse.ok) {

        /* ----- Nettoyer sauf le bouton close ------ */

        while (pokemonSideDetails.lastChild !== closeBtn) {
            pokemonSideDetails.removeChild(pokemonSideDetails.lastChild);
        }


        /* ----- Charger data ------ */

        const detailsData = await detailsResponse.json();
        console.log(detailsData);


        /* ----- Création des éléments ------ */

        detailsList = document.createElement("ul");
        abilitiesList = document.createElement("ul");
        abilitiesEl = document.createElement("li");

        weightNode = document.createElement("li");
        heightNode = document.createElement("li");

        detailsImage = document.createElement("img");


        /* ----- Ajout classes ------ */

        detailsImage.classList.add("details__image");
        detailsList.classList.add("details__list");
        abilitiesList.classList.add("abilities__list");

        weightNode.classList.add("details__weight");
        heightNode.classList.add("details__height");


        /* ----- Remplissage contenu ------ */

        detailsImage.src =
            detailsData.sprites.other.showdown.front_default;

        weightNode.textContent = detailsData.weight;
        heightNode.textContent = detailsData.height;


        /* ----- Append HTML ------ */

        pokemonSideDetails.appendChild(detailsImage);

        pokemonSideDetails.appendChild(detailsList);
        detailsList.appendChild(heightNode);
        detailsList.appendChild(weightNode);

        pokemonSideDetails.appendChild(abilitiesList);


        /* ----- Abilities ------ */

        for (let n = 0; n < detailsData.abilities.length; n++) {
            abilitiesEl = document.createElement("li");
            abilitiesEl.classList.add("abilities__el");

            abilitiesEl.textContent =
                detailsData.abilities[n].ability.name;

            abilitiesList.appendChild(abilitiesEl);
        }


        /* ----- Stats ------ */

        for (let n = 0; n < detailsData.stats.length; n++) {
            statsEl = document.createElement("li");
            statsEl.classList.add("stats__el");

            statsEl.textContent =
                detailsData.stats[n].base_stat +
                " " +
                detailsData.stats[n].stat.name;

            abilitiesList.appendChild(statsEl);
        }
    }
}


/* =========================================================
   ÉVÈNEMENTS : Fermeture du panneau de détails
   ========================================================= */
function closeModal (){

        while (pokemonSideDetails.lastChild !== closeBtn) {
            pokemonSideDetails.removeChild(pokemonSideDetails.lastChild);
        }

        pokemonSideDetails.classList.remove("details__active");
}

closeBtn.addEventListener("click", () => {
    closeModal ()
});

window.addEventListener("keydown", (e) => {
    closeModal ()
});

document.addEventListener("click", (e) => {
    // Vérifie si la modal est ouverte
    if (pokemonSideDetails.classList.contains("details__active")) {
        // Si le clic n'est pas à l'intérieur de la modal
        if (!pokemonSideDetails.contains(e.target)) {
            closeModal();
        }
    }
});




/* =========================================================
   ÉVÈNEMENTS : Pagination (Next / Previous)
   ========================================================= */

nextBtn.addEventListener("click", () => {

    while (grid.firstChild) grid.removeChild(grid.firstChild);

    offset += 20;

    url =
        "https://pokeapi.co/api/v2/pokemon/?offset=" +
        offset +
        "&limit=" +
        limit;

    recupereListePokemon();
});


previousBtn.addEventListener("click", () => {

    if (offset >= 20) {

        while (grid.firstChild) grid.removeChild(grid.firstChild);

        offset -= 20;

        url =
            "https://pokeapi.co/api/v2/pokemon/?offset=" +
            offset +
            "&limit=" +
            limit;

        recupereListePokemon();
    }
});
