import './FilmCard.css'

function FilmCard({filme}){
    return(
        <article className='film-card'>
        <figure>
            <img src={filme.imagem} alt={filme.titulo} />
        </figure>
        <h2>{filme.titulo}</h2>
        <p>{filme.ano} ° {filme.genero}</p>
        </article>
    )
}

export default FilmCard;