import Navbar from "../celula/NavBar.jsx"
import FilmCard from "../organismo/FilmCard.jsx"


const filmes = [
    {
        id:1,
        titulo: "Enrolados",
        ano: 2011,
        genero: "Fantasia",
        imagem: "https://i.pinimg.com/1200x/0c/13/b0/0c13b0ee49b608fe44d37f22430a76d8.jpg"
    },
    {
        id:2,
        titulo: "Bela e Fera",
        ano: 2017,
        genero: "Fantasia",
        imagem: "https://i.pinimg.com/736x/4a/57/00/4a5700b0bc388e94dc772a03b81e22ff.jpg"
    },
    {
        id:3,
        titulo: "A Bela Adormecida",
        ano: 1967,
        genero: "Fantasia",
        imagem: "https://i.pinimg.com/1200x/09/5a/92/095a92d51dc0411475fb0369af47425b.jpg"
    },
    {
        id:4,
        titulo: "Cinderela",
        ano: 1950,
        genero: "Fantasia",
        imagem: "https://i.pinimg.com/736x/9a/fd/14/9afd144180793f82c0a2da534fb4af0f.jpg"
    },
    {
        id:5,
        titulo: "A princesa e o sapo",
        ano: 2009,
        genero: "Fantasia",
        imagem: "https://i.pinimg.com/1200x/63/91/0c/63910c6756b8d87c1f376d8fe26c3493.jpg"
    }
]

function Home(){
    return(
        <>
            <Navbar/>
            <header>
                <h1>Catálogo de Filmes</h1>
            </header>
            <main>
                <div className="film-list">
                    {filmes.map((filme) =>(
                        <FilmCard key={filme.id} filme={filme}/>
                    ))}
                </div>
            </main>
        </>
    )
}

export default Home;