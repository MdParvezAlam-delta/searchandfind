import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

export default function SearchBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const isHome = location.pathname === '/';
  const urlQuery = params.get('q') || '';
  const [text, setText] = useState(urlQuery);

  // On Home, keep the input in sync with ?q= (e.g. back/forward navigation).
  useEffect(() => {
    if (isHome) setText(urlQuery);
  }, [isHome, urlQuery]);

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    if (isHome) {
      // Update only ?q= so an active ?letter= category stays selected.
      const next = new URLSearchParams(params);
      if (value) next.set('q', value);
      else next.delete('q');
      setParams(next, { replace: true });
    } else {
      // Typing on another page takes the user to Home with the query kept in the URL.
      navigate(value ? `/?q=${encodeURIComponent(value)}` : '/');
    }
  };

  return (
    <input
      type="search"
      className="search-input"
      placeholder="Search cards by name"
      aria-label="Search cards by name"
      value={text}
      onChange={handleChange}
    />
  );
}
