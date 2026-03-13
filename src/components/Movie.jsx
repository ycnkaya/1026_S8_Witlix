import './Movie.css'
import { useEffect, useState } from "react"
import { useParams,useHistory } from "react-router-dom";
import Comments from './Comments';

function Movie({ allMovies  }) {
    const [movie, setMovie] = useState({});
    const {id} = useParams();
    const history = useHistory();

    useEffect(() => {
        if(id)
        {
            const film = allMovies.find(movie => movie.id === Number(id));
            setMovie(film);
        }
        else{
            history.push("/movies");
        }
    }, [id, allMovies]);

    if (!movie || !movie.img) {
      return <div className="loading">Yükleniyor veya Film Bulunamadı...</div>;
    }

  return (
    <div className="movie-details">
      <img src={`/assets/${movie.img}`} alt={movie.name} />
      <h1>{movie.name}</h1>
      <p>{movie.derscription}</p>
      <Comments filmId={movie.id} />
    </div>
  )
}

export default Movie
