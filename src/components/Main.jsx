import { useState } from 'react';
import './Main.css';

export default function Main() {
  const [baslik, setBaslik] = useState('Movie Name');

  const handleChange = (e) => {
    e.preventDefault();
    setBaslik('Ölümlü Dünya');
  };

  return (
    <main>
      <h1>{baslik}</h1>
      <div className="rating dflex">
        <div className="stars">
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star-half-stroke"></i>
        </div>
        <span>7.4 IMDB</span>
        <span className="age">16+</span>
        <span>2h 20m</span>
      </div>
      <p>
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book.
      </p>
      <div className="detail">
        <ul>
          <li>
            <span>Starring:</span> Lorem Ipsum, Lorem Ipsum
          </li>
          <li>
            <span>Genre:</span> Lorem Ipsum, Lorem Ipsum
          </li>
          <li>
            <span>Tags:</span> Lorem Ipsum, Lorem Ipsum
          </li>
        </ul>
      </div>
      <a href="" onClick={handleChange}>
        <i className="fa-solid fa-play"></i> Play Now
      </a>
    </main>
  );
}
