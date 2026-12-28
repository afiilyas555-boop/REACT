import { Link, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Counter from './pages/Counter.jsx';

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>React : Routage et Redux</h1>
        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/about">À propos</Link>
          <Link to="/counter">Compteur Redux</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="*" element={<h2>Page introuvable (404)</h2>} />
        </Routes>
      </main>
    </div>
  );
}