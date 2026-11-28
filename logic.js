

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
//BASIC VISULATIZATION
//1 convert object in array
//2 loop thourg the array
//3 create and append cards
//4 conditional rednering bg color by type

//SEARCH BAR
//1 target 

Object.values(pokemons).forEach(pokemon=> {
    const targetDiv= document.querySelector("#pokemon-container");
    const card= document.createElement("div")
    targetDiv.append(card)

    card.innerHTML = ` 
        <div class="pokemon-card" >
            <h2> ${pokemon.name}  </h2>
            <h4> ${pokemon.type} </h4> 
            <h4> ${pokemon.hp} </h4> 
        </div>
    `
    
    if (pokemon.type === "Fire") {
      card.style.backgroundColor = "orange";
    } else if (pokemon.type === "Water") {
      card.style.backgroundColor = "lightblue";
    } else if (pokemon.type === "Grass") {
      card.style.backgroundColor = "lightgreen";
    } else if (pokemon.type === "Electric") {
      card.style.backgroundColor = "yellow";
    }
})

//SEARCH BAR
//1 target 
//addEventListenr(input)
//filter+includes
//dinamically render UI-make a function that gets an array as argument

document.querySelector("#search").addEventListener("input", (event)=> {
    const searchedWrod= event.target.value.toLowerCase()
    const pokemonArray= Object.values(pokemons)
    console.log(pokemonArray)
    const filteredPokemon=  pokemonArray.filter(pokemon=> pokemon.name.toLowerCase().includes(searchedWrod))
        
        // 
    
        renderPokemons(filteredPokemon)
    console.log(filteredPokemon)
    
})

function renderPokemons(pokemonArray) {
    const targetDiv = document.querySelector("#pokemon-container");
    targetDiv.innerHTML = "";

    pokemonArray.forEach(pokemon => {
        const card = document.createElement("div");
        targetDiv.append(card);

        card.innerHTML = `
            <div class="pokemon-card">
                <h2>${pokemon.name}</h2>
                <h4>${pokemon.type}</h4>
                <h4>${pokemon.hp}</h4>
            </div>
        `;

        if (pokemon.type === "Fire") {
            card.style.backgroundColor = "orange";
        } else if (pokemon.type === "Water") {
            card.style.backgroundColor = "lightblue";
        } else if (pokemon.type === "Grass") {
            card.style.backgroundColor = "lightgreen";
        } else if (pokemon.type === "Electric") {
            card.style.backgroundColor = "yellow";
        }
    });
}
//Challenges
//1 add 3 more pokemon to the object
//display an emoji depending on the pokemon type
//add buttons to filter pokemon by tipe
//add a button to sort pokemon by hp
