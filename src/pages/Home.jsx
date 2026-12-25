import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Card from '../components/Card';
import { getCards } from '../utils/seedCards';

export default function Home() {
  const [params] = useSearchParams();
  const query = (params.get('q') || '').trim().toLowerCase();
  const cards = useMemo(() => getCards(), []);

  const results = cards
    .filter((card) => card.name.toLowerCase().includes(query))
    .slice(0, 20);

  return (
    <div className="cards-grid">
      {results.length > 0 ? (
        results.map((card) => <Card key={card.id} card={card} />)
      ) : (
        <p className="no-results">No results found</p>
      )}
    </div>
  );
}
