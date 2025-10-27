const formulario = document.querySelector("form")
const pokedex = document.querySelector("section")

formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault()
    const pokemonConsulta = formulario.querySelector("input").value
    const res = 
        await fetch("https://pokeapi.co/api/v2/pokemon/"+pokemonConsulta)
    console.log(res);

    const pokemon = await res.json()

    const tipos = pokemon.types.map(tipo => {
        return `<span class='${tipo.type.name} p-3'>${tipo.type.name}</span>`
    })

    const tarjeta = `<article class="bg-slate-100 p-3">
            <div>
                <img class="mx-auto" src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            </div>
            <h3 class="text-center">${pokemon.name}</h3>
            <div class="bg-red-200 my-8 py-4 px-2 flex justify-evenly">
                ${tipos.join("")}
            </div>
            <div class="text-center">
                <button class="text-white bg-gray-900 w-48 p-6 rounded-xl" data-sonido="${pokemon.cries.latest}">
                    Grito
                </button>
            </div>
        </article>`

    pokedex.insertAdjacentHTML("afterbegin", tarjeta)
});

pokedex.addEventListener("click", function(evento){
    console.log(evento.target.tagName);

    if (evento.target.tagName === "BUTTON") {
        const sonido = evento.target.getAttribute("data-sonido")
        const reproducir = new Audio(sonido)
        reproducir.play()
    }
    
})