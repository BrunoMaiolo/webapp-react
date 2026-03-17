import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    console.log("Carico film con id:", id);

    axios.get(`http://localhost:3000/movies/${id}`)
      .then(res => {
        console.log("FILM:", res.data);
        setMovie(res.data);
      })
      .catch(err => console.error("Errore:", err));
  }, [id]);

  if (!movie) return <p>Caricamento...</p>;

  return (
    <div>
      <h1>{movie.title}</h1>

      <h2>Recensioni</h2>

      {movie.reviews.length > 0 ? (
        movie.reviews.map(review => (
          <div key={review.id}>
            <p><strong>{review.name}</strong></p>
            <p>{review.text}</p>
          </div>
        ))
      ) : (
        <p>Nessuna recensione</p>
      )}
    </div>
  );
}

export default MovieDetail;