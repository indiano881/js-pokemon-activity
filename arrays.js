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
/* console.log("arrays.js")
//we are going to do /return words with lenght >=8 /filter even numbers 
//1.forEach console.log /return words with lenght >=8 /filter even numbers 
pokemonArray.forEach((pokemon)=> {
  
  if (pokemon.length>= 8) {
    console.log(pokemon)
  } else {
    console.log("too short")
  }
})
randomNumbers.forEach(num=>{
  randomNumbersPlus10.push(num+10)
} )
console.log(randomNumbersPlus10)

//filter- charAt()
const newCopyArrayNumber = randomNumbers.filter(num=> num % 2 === 0)
console.log(newCopyArrayNumber)
const newArr = pokemonArray.filter((pokemon)=> pokemon.slice(0,2) === "Ch")
console.log(newArr) */















//includes
//console.log(pokemonArray.includes("Pikachu"))



//Sort - start woth sorting with strings! Mutation vs ToSorted();

randomNumbers.sort((a,b)=> a-b)
console.log(randomNumbers)

//TLTT
//with arrays and objects and they methods be always caerfull!!!!!!! Read documentation twice!

/* 
4 mthods
undifined
copy
bollean
change orignal array


*/