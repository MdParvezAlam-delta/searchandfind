import { Link, useParams } from 'react-router-dom';
import { getCardById } from '../utils/seedCards';

export default function CardDetail() {
  const { id } = useParams();
  const card = getCardById(id);

  if (!card) {
    return (
      <section className="card-detail">
        <h2>Card not found</h2>
        <Link to="/">Back to all cards</Link>
      </section>
    );
  }

  return (
    <section className="card-detail">
      <h2>{card.name}</h2>
      <dl>
        <dt>ID</dt>
        <dd>{card.id}</dd>
        <dt>First letter</dt>
        <dd>{card.name.charAt(0).toUpperCase()}</dd>
        <dt>Name length</dt>
        <dd>{card.name.length} characters</dd>
      </dl>
      <Link to="/" className="btn">Back to all cards</Link>
    </section>
  );
}
