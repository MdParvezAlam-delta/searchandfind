import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>© {year} Search and Find. All rights reserved.</p>
      <nav className="footer-links">
        <Link to="/">Home</Link>
        <a href="#top">Back to top</a>
      </nav>
    </footer>
  );
}
