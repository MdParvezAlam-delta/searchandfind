import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Card from '../components/Card';
import { getCards } from '../utils/seedCards';

export default function Home() {
  const [params] = useSearchParams();
  const query = (params.get('q') || '').trim().toLowerCase();
  const letter = (params.get('letter') || '').toUpperCase();
  const cards = useMemo(() => getCards(), []);

  const results = cards
    .filter((card) => card.name.toLowerCase().includes(query))
    .filter((card) => !letter || card.name.charAt(0).toUpperCase() === letter)
    .slice(0, 20);

  return (
    <>
      <p className="intro">Browse the cards below, or search by name to find one quickly.</p>
      <p className="result-count">
        Showing {results.length} of {cards.length} cards
      </p>
      <div className="cards-grid">
        {results.length > 0 ? (
          results.map((card) => <Card key={card.id} card={card} />)
        ) : (
          <p className="no-results">No results found</p>
        )}
      </div>
    </>
  );
}
