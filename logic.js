

console.log("gg")

const pokemons = {
  pikachu: {
    name: "Pikachu",
    type: "Electric",
    hp: 35
  },
  charmander: {
    name: "Charmander",
    type: "Fire",
    hp: 39
  },
  squirtle: {
    name: "Squirtle",
    type: "Water",
    hp: 44
  },
  bulbasaur: {
    name: "Bulbasaur",
    type: "Grass",
    hp: 45
  },
  eevee: {
    name: "Eevee",
    type: "Normal",
    hp: 55
  }
};

const pokemonDiv= document.querySelector("#pokemon-container")




//A. BASIC VISULATIZATION
Object.values(pokemons).forEach((nestedPokemonObject)=> {
  const appendedDiv= document.createElement("div")
  pokemonDiv.append(appendedDiv)

  appendedDiv.innerHTML = `
        <h2>${nestedPokemonObject.name} </h2>
        <h4>${nestedPokemonObject.type} </h4>
        <h4>${nestedPokemonObject.hp} </h4>
      `

      if (nestedPokemonObject.type==="Fire") {
        appendedDiv.style.backgroundColor= "Red";
      } else if (nestedPokemonObject.type==="Grass") {
        appendedDiv.style.backgroundColor= "green";
      } else if (nestedPokemonObject.type==="Water") {
        appendedDiv.style.backgroundColor= "blue";
      }
})



const searchBar =document.querySelector("#search")
//B. SEARCH BAR
searchBar.addEventListener("input", (event) => {
  console.log(event.target.value)
  let userSearchedPokemon = event.target.value

  console.log(Object.values(pokemons).filter((item)=> item.name.toLowerCase().includes(userSearchedPokemon)))

})
//C. RENDER UI

//CHALLENGES
//1 add 3 more pokemon to the object
//display an emoji depending on the pokemon type
//add buttons to filter pokemon by tipe
//add a button to sort pokemon by hp
