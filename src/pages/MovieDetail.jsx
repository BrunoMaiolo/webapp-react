import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function MovieDetail() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  //  state form
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [vote, setVote] = useState("");

  //  GET film
  useEffect(() => {
    axios
      .get(`http://localhost:3000/movies/${id}`)
      .then((res) => {
        setMovie(res.data);
      })
      .catch((err) => console.error("Errore:", err));
  }, [id]);

  //  POST recensione
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`http://localhost:3000/movies/${id}/reviews`, {
        name,
        text,
        vote,
      });

      const res = await axios.get(`http://localhost:3000/movies/${id}`);
      setMovie(res.data);

      // reset campi
      setName("");
      setText("");
      setVote("");

    } catch (err) {
      console.error("Errore invio recensione:", err);
    }
  };

  if (!movie) return <p>Caricamento...</p>;

  return (
    <div>
      <h1>{movie.title}</h1>

      <h2>Recensioni</h2>

      {movie.reviews.length > 0 ? (
        movie.reviews.map((review) => (
          <div key={review.id}>
            <p><strong>{review.name}</strong></p>
            <p>{review.text}</p>
          </div>
        ))
      ) : (
        <p>Nessuna recensione</p>
      )}

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Scrivi la recensione"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Voto"
          value={vote}
          onChange={(e) => setVote(e.target.value)}
        />

        <button type="submit">Invia recensione</button>
      </form>
    </div>
  );
}

export default MovieDetail;