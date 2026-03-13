import { useEffect, useState } from 'react';
import './Movies.css';
import { useParams, Link } from 'react-router-dom';

export default function Movies({ allMovies }) {
  const [filmler, setFilmler] = useState(allMovies);
  const { cat } = useParams();

  useEffect(() => {
    if (cat) {
      const filtered = allMovies.filter((film) => film.cat === cat);
      setFilmler(filtered);
    } else {
      setFilmler(allMovies);
    }
  }, [cat, allMovies]);

  return (
    <>
    <Link to="/movies">All Movies</Link>
    <section id="allMovies">
      <div className="section-items dflex">
        {filmler.map((item) => (
          <div key={item.id} className="item">
            <img src={`/assets/${item.img}`} alt="" />
            <Link to={`/movie/${item.id}`}>
              <i className="fa-solid fa-play"></i> Play Now
            </Link>
          </div>
        ))}
      </div>
    </section>
    </>
  );
}
