// Ejercicio B
//  Consumir la API https://pokeapi.co/api/v2/pokemon/${param}, donde param puede tomar el valor de "id" o "name" del pokemon.
//  Crear una interfaz que dé al usuario la opción de hacer la búsqueda por id de manera aleatoria (Considerar un rango del 1 al 150) o por nombre. Ejemplos:
// Búsqueda por id: https://pokeapi.co/api/v2/pokemon/132
// Búsqueda por nombre: https://pokeapi.co/api/v2/pokemon/ditto
// Mostrar la ficha del pokémon con la información más representativa. Para la elaboración de la ficha puede hacer uso de bootstrap, materialize o cualquier otra librería externa, en su defecto elaborarla nativamente con HTML y CSS.
// Colocar un botón para que despliegue más información detallada del pokémon (puede ser en un modal o una nueva página).
// Colocar un botón para añadir el pokemon a una tabla, si el usuario así lo desea, se generará una fila dinámicamente por cada criatura añadida (Un máximo de 6).  Sí el pokémon que se desea añadir ya existe en la tabla, éste  no se insertará.


const contentPokemon = document.querySelector('.content-pokemon');
const modal = document.querySelector('.modal');
const btn = document.querySelector('.btn');

const showDOM = (pokemon) => {

    contentPokemon.innerHTML = " ";

    // const imagen = document.createElement('img');
    //       imagen.src = pokemon.sprites.other["official-artwork"].front_default;
    //       imagen.alt = pokemon.name;
    // const namePokemon = document.createElement('p');
    //       namePokemon.textContent = pokemon.name

    contentPokemon.innerHTML = `
        <img src="${pokemon.sprites.other["official-artwork"].front_default}">
        <p>#${pokemon.id} ${pokemon.name}</p>

    `;

    let abilities = pokemon.abilities.map(ability => {
         return ability.ability.name
    })
    
    
   let type = pokemon.types.map(type => {
        return type.type.name
   })


    modal.innerHTML = `
        <h2>CARD</h2>
        <p>Nombre: ${pokemon.name}</p>
        <p>Habilidades: ${abilities.join(", ")}</p>
        <p>Tipo: ${type.join(", ")}</p>
    `;
    //   contentPokemon.append(imagen, namePokemon);
};

const getPokemon = async (id) => {

    const URL = `https://pokeapi.co/api/v2/pokemon/${id}`;

    try{

        const response = await fetch(URL);

        if(!response.ok){

            throw new Error('Ocurrio un error');

        }

        const data = await response.json();
        console.log(data)
        showDOM(data)

    }catch(error){

        console.log(error)

    }

};

const pokeRandom = () => {

    let numRamdom = Math.floor(Math.random() * 150 - 1)
        console.log(numRamdom);
        getPokemon(numRamdom);

};

btn.addEventListener('click', pokeRandom);



