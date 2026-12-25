export default function Card({ card }) {
  return (
    <article className="card">
      <h3 className="card-name">{card.name}</h3>
      <small className="card-id">ID: {card.id}</small>
    </article>
  );
}
