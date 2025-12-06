"use strict";
//version then
const pokemonInput = document.querySelector("#research__pokemon");
const pokemonBtn = document.querySelector(".research__pokemon-btn");

const grid = document.querySelector(".grid");
const cardNode = document.querySelector(".card");
const nomNode = document.querySelector(".card__name");
const tailleNode = document.querySelector(".taille");
const poidNode = document.querySelector(".poid");
const typeNode = document.querySelector(".card__types");
const imageNode = document.querySelector(".card__image");
const btnNode = document.querySelectorAll(".card__btn");

const limit = 20;
const offset = 20;

// pokemonBtn.addEventListener("click", () => {
//     console.log(pokemonInput.value)
//     fetch("https://pokeapi.co/api/v2/pokemon/" + pokemonInput.value).then((response) => { //Dans les paramètre du then, on met la réponse
//         console.log(response);
//
//         if (response.ok) {
//             //transformer la réponse en json
//             response.json().then((data) => {
//
//                 //Nettoyage de l'image précédente
//                 //imageNode.innerHTML = ""; torp agressif, enlève notre texte
//                 const old_pic = imageNode.querySelectorAll("img")
//                 old_pic.forEach((oldSprites) => {
//                     oldSprites.remove();
//                 })
//
//                 const img = document.createElement("img");
//                 img.src = data.sprites.front_default;
//                 imageNode.appendChild(img);
//
//
//                 console.log(data);
//                 console.log(data.types);
//                 console.log(nomNode);
//
//
//                 nomNode.textContent = data.name;
//                 tailleNode.textContent = data.height;
//                 poidNode.textContent = data.weight;
//                 typeNode.textContent = ""
//                 for (let i = 0; i < data.types.length; i++) {
//                     console.log(data.types[i]);
//                     console.log(data.types[i].type);
//                     console.log(data.types[i].type.name);
//                     typeNode.textContent += data.types[i].type.name + ", ";
//                 }
//                 console.log(data.name)
//             })
//
//
//         }
//     })
// })


// pokemonBtn.addEventListener("click", async () => {
//     console.log("tqt")
// })
async function recupreListePokemon(){
    for(let i = 0; i < limit; i++) {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon/"+i);
        if (response.ok) {
            const data = await response.json();

            //création des carte et ajout du contenu des cartes
            let card = document.createElement("div");
            let cardName = document.createElement("h2");
            let picture = document.createElement("img");
            let typesList  = document.createElement("ul");
            let detailsBtn = document.createElement("button");

            //ajout des classes de chaque éléments
            card.classList.add("card");
            picture.classList.add("card__image");
            cardName.classList.add("card__name");
            typesList.classList.add("card__types");
            detailsBtn.classList.add("card__btn");


            //ajouter les cartes à la grid
            grid.appendChild(card);

            //association du contenu au bonnes balises
            cardName.textContent = data.name;
            picture.src = data.sprites.other["official-artwork"].front_default;
            detailsBtn.textContent = "Détails";

            //ajout des éléments à la cartes
            card.appendChild(cardName);
            card.appendChild(picture);
            card.appendChild(typesList);

            //récupération des types et créations de liste pour les afficher
            for (let n = 0; n < data.types.length; n++) {
                let typesEl = document.createElement("li");
                typesEl.classList.add("card__types-el");

                typesList.appendChild(typesEl);
                typesEl.textContent = data.types[n].type.name;
                console.log(data.types[n].type.name);
            }

            card.appendChild(detailsBtn);
            detailsBtn.id = cardName.textContent;

            detailsBtn.addEventListener("click", () => {
                async function showPokemonDetails(){
                    const detailsResponse = await fetch("https://pokeapi.co/api/v2/pokemon/"+detailsBtn.id);

                    if (detailsResponse.ok) {
                        //data des détails et le mettre dans le json
                        const detailsData = await detailsResponse.json();
                        console.log(detailsData);

                    }
                }
                showPokemonDetails()
            })
        }

    }

}


//récupération des différentes couleurs de pokeapi

let colorTab = [];
let colorNonSorted = [];
for(let i = 0 ; i<50 ; i++){
    fetch("https://pokeapi.co/api/v2/pokemon-color").then((response) => {
        if(response.ok){
            response.json().then((dataColor) => {
                console.log(dataColor);
            })
        }
    })
}

recupreListePokemon()

