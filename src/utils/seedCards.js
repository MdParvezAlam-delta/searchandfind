import { KEYS, getItem, setItem, hasItem } from './storage';

const CARD_COUNT = 20;

const FIRST_NAMES = [
  'Olivia', 'Liam', 'Amara', 'Noah', 'Priya', 'Mateo', 'Hana', 'Lucas', 'Zara', 'Ethan',
  'Mira', 'Kenji', 'Sofia', 'Arjun', 'Ava', 'Omar', 'Elena', 'Ravi', 'Ines', 'Theo',
  'Yara', 'Felix', 'Nadia', 'Diego', 'Leah', 'Ivan', 'Maya', 'Samir', 'Chloe', 'Tariq',
];

const LAST_NAMES = [
  'Bennett', 'Okafor', 'Lindqvist', 'Moreno', 'Sato', 'Patel', 'Rossi', 'Nakamura', 'Haddad', 'Fischer',
  'Kowalski', 'Silva', 'Dubois', 'Chen', 'Novak', 'Ibrahim', 'Larsen', 'Ortega', 'Mensah', 'Brooks',
  'Ferreira', 'Kim', 'Aziz', 'Walsh', 'Varga', 'Jensen', 'Costa', 'Reyes', 'Tanaka', 'Mehta',
];

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const randomId = () => Math.random().toString(36).slice(2, 8);

function generateCards() {
  const names = new Set();
  while (names.size < CARD_COUNT) {
    names.add(`${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`);
  }
  return [...names].map((name) => ({ id: randomId(), name }));
}

// Only generates cards when the key is missing; existing cards are never regenerated.
export function seedCardsIfMissing() {
  if (hasItem(KEYS.cards)) return;
  setItem(KEYS.cards, generateCards());
}

export function getCards() {
  const cards = getItem(KEYS.cards, []);
  if (!Array.isArray(cards)) return [];
  return cards.filter((card) => card && typeof card.name === 'string');
}

export function getCardById(id) {
  return getCards().find((card) => card.id === id) || null;
}
