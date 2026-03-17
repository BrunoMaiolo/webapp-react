import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    console.log("Chiamata API in corso...");

    axios.get("http://localhost:3000/movies")
      .then(res => {
        console.log("RISPOSTA BACKEND:", res.data);
        setMovies(res.data);
      })
      .catch(err => {
        console.error("ERRORE:", err);
      });

  }, []);

  return (
    <div>
      <h1>Home</h1>

      {movies.length === 0 ? (
        <p>Caricamento...</p>
      ) : (
        movies.map(movie => (
          <div key={movie.id}>
           <Link to={`/movies/${movie.id}`}>
              <h3>{movie.title}</h3>
            </Link>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;