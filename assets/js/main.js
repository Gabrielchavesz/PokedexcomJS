const pokemonList = document.getElementById('pokemonList')
const loadMoreButton = document.getElementById('loadMoreButton')

const maxRecords = 151
const limit = 10
let offset = 0

function loadPokemonItems(offset, limit) {
    return pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        const newHtml = pokemons.map((pokemon) => `
            <li class="pokemon type-${pokemon.type}">
                <span class="number">#${pokemon.number.toString().padStart(3, '0')}</span>
                <span class="name">${pokemon.name}</span>
                <img src="${pokemon.photo}" alt="${pokemon.name}">
                <div class="types">
                    ${pokemon.types.map((type) => `<span class="type">${type}</span>`).join('')}
                </div>
            </li>
        `).join('')

        pokemonList.innerHTML += newHtml
    })
}

loadPokemonItems(offset, limit)

loadMoreButton.addEventListener('click', () => {
    // Feedback visual
    loadMoreButton.disabled = true
    loadMoreButton.textContent = 'Carregando...'

    offset += limit
    const qtdRecordsNextPage = offset + limit

    // Espera carregar antes de alterar o botão de novo
    if (qtdRecordsNextPage >= maxRecords) {
        const newLimit = maxRecords - offset
        loadPokemonItems(offset, newLimit).then(() => {
            loadMoreButton.remove()
        })
    } else {
        loadPokemonItems(offset, limit).then(() => {
            loadMoreButton.disabled = false
            loadMoreButton.textContent = 'Load More'
        })
    }
})
