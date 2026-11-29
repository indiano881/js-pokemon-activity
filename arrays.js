const pokemonArray = [
  "Pikachu",
  "Bulbasaur",
  "Charmander",
  "Charizard",
  "Squirtle",
  "Eevee",
  "Snorlax",
  "Mewtwo",
  "Jigglypuff",
  "Gengar"
];

const randomNumbers = [12, 45, 7, 89, 23, 56, 3, 78, 34, 91];
const randomNumbersPlus10= [];

//we are going to do /return words with lenght >=8 /filter even numbers 
randomNumbers.forEach((num)=> {
    if (num %2 === 0 )
    randomNumbersPlus10.push(num+10)
})
    
console.log(randomNumbersPlus10)

//1.forEach console.log /return words with lenght >=8 /filter even numbers 

//filter- charAt()
const targetFirstLetter = (string, index, letter) => {
     return string.charAt(index)===letter
}

const newPokemonArray= pokemonArray.filter(pokemon=> targetFirstLetter(pokemon, 0, "B"))
console.log(newPokemonArray)
//includes
console.log(pokemonArray.includes("Charmander"))



//Sort - start woth sorting with strings! Mutation vs ToSorted();

