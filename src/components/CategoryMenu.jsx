import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getCards } from '../utils/seedCards';

// Groups cards by the first letter of their name. Selecting a letter goes to Home with ?letter=.
export default function CategoryMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const activeLetter = (params.get('letter') || '').toUpperCase();

  const letters = useMemo(
    () => [...new Set(getCards().map((card) => card.name.charAt(0).toUpperCase()))].sort(),
    []
  );

  // Close the menu on outside click or Escape.
  useEffect(() => {
    if (!open) return undefined;
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const pick = (letter) => {
    const next = new URLSearchParams();
    const q = params.get('q');
    if (q) next.set('q', q);
    if (letter) next.set('letter', letter);
    setOpen(false);
    navigate(`/?${next.toString()}`);
  };

  return (
    <div className="category-menu" ref={menuRef}>
      <button
        type="button"
        className="btn"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        Categories{activeLetter ? `: ${activeLetter}` : ''}
      </button>
      {open && (
        <div className="category-panel" role="menu">
          <button
            type="button"
            role="menuitem"
            className={`category-item${!activeLetter ? ' active' : ''}`}
            onClick={() => pick('')}
          >
            All
          </button>
          {letters.map((letter) => (
            <button
              key={letter}
              type="button"
              role="menuitem"
              className={`category-item${activeLetter === letter ? ' active' : ''}`}
              onClick={() => pick(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
