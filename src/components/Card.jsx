export default function Card({ card }) {
  return (
    <Link to={`/card/${card.id}`} className="card card-link">
      <h3 className="card-name">{card.name}</h3>
      <small className="card-id">ID: {card.id}</small>
    </Link>
  );
}
