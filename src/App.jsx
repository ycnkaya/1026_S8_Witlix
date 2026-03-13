import './App.css';
import Header from './components/Header';
import Main from './components/Main';
import Popular from './components/Popular';
import Recommended from './components/Recommended';
import Footer from './components/Footer';
import { useEffect, useState } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Movies from './components/Movies';
import Movie from './components/Movie';

const Wrapper = styled.div`
  max-width: ${(props) => (props.test === '1' ? '800px' : '1000px')};
  margin: 0 auto;
  padding: 2rem 0;
  display: flex;
  flex-direction: column;
  row-gap: 2rem;
`;

function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get('/movies.json')
      .then((response) => {
        setMovies(response.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <Router>
      <Wrapper test="1">
        <Header />
        <Switch>
          <Route path="/" exact>
            <Main />
            <Popular
              filmler={movies.filter((item) => item.type === 0)}
              baslik="Popular Movies"
            />
            <Recommended
              filmler={movies.filter((item) => item.type === 1)}
              baslik="Recommended Movies"
            />
          </Route>
          <Route path="/movies/:cat?">
            <Movies allMovies={movies} />
          </Route>
          <Route path="/movie/:id?">
            <Movie allMovies={movies} />
          </Route>
        </Switch>
        <Footer />
      </Wrapper>
    </Router>
  );
}

export default App;
