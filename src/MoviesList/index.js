import React, { useState, useEffect } from 'react' 

const MoviesList = () => {
    const [movies, setMovies] = useState([]) // EN LUGAR DE DECLARAR UNA LISTA DE OBJETOS COMO ES LO USUAL, SE HACE ESTO ↓↓
        // "movies" ES CADA ELEMENTO DEL ARRAY EN RESPUESTA
        useEffect(() => {
            // console.log(movies) PARA CUANDO SE LLAMA A MOVIES...
            const fetchMovies = async () => { // ESTO ES UN EJEMPLO, AQUÍ IRÍA "fetch(url)"
                try {
                    const response = await axios.get('url')
                } catch {

                }
            }
            fetchMovies()
        }, []) // "movies" TAMBIÉN IRÍA DENTRO DE ESTOS "[]" PARA EJECUTAR UN EFECTO CUANDO "movies" CAMBIE
    // SE PUEDE USAR TODO ESTE BLOQUE DE NUEVO PARA DIFERENTES EFECTOS (CUANDO "movies" CAMBIE O SÓLO AL SER RENDERIZADO, POR EJEMPLO)
    // useEffect() SE EJECUTA SÓLO UNA VEZ COMO componentDidMount()

    return (
        <>
            <h2>Películas</h2>
            <section>
                {
                    movies.map(movie => { 
                        const { id, title, year } = movie ; // DESESTRUCTURA, SE USA "KEY" POR CUESTIONES DE RENDIMIENTO
                            return (
                                <article key={id}>
                                    <h3>{title}</h3>
                                    <p>{year}</p>
                                </article>
                            )
                            /* movies.map(movie => ( // "()" PARA RETORNO EXPLÍCITO, SI NO: { return ( content ) }
                                <article key={movie.id}>
                                    <h3>{movie.title}</h3>
                                    <p>{movie.year}</p>
                                </article> 
                            )) */
                        }
                    )
                }
            </section>
        </> // LOS FRAGMENT DESAPARECEN DEL DOM
    )
} 
export default MoviesList 