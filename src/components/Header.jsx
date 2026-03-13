import './Header.css';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header id="header" className="dflex">
      <Link to="/">
        <img
          className="logo"
          src="/assets/WitFlix.png"
          alt=""
          height="24"
        />
      </Link>
      <nav className="menu dflex">
        <Link to="/movies/popular">Popüler</Link>
        <Link to="/movies/dizi">Dizi</Link>
        <Link to="/movies/film">Film</Link>
        <Link to="/movies/belgesel">Belgesel</Link>
      </nav>
      <div className="user-control-panel dflex">
        <input type="text" placeholder="film ara..." />
        <i className="fa-solid fa-bell"></i>
        <i className="fa-regular fa-user"></i>
      </div>
    </header>
  );
}
