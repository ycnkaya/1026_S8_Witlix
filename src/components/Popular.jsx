import './Popular.css';
import { Link } from 'react-router-dom';

export default function Popular(props) {
  const { filmler, baslik } = props;

  return (
    <section id="popular">
      <div className="section-header dflex">
        <h3>{baslik}</h3>
        <Link to="/movies">View all</Link>
      </div>
      <div className="section-items dflex">
        {filmler.map((item, index) => (
          <div key={item.id} className="item">
            <img src={`./src/assets/${item.img}`} alt="" />
            <Link to={`/movie/${item.id}`}>
              <i className="fa-solid fa-play"></i> Play Now
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
