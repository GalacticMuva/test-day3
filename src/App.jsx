import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import ContactPage from './components/ContactPage';
import { ApiPets } from './components/apiPets';


function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-dark bg-dark p-3 mb-4">
        <div className="container">
          <Link className="text-white me-3" to="/">Home</Link>
          <Link className="text-white" to="/contact">Contact</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>

          <Route path="/" element={<><Home /><ApiPets /></>} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App
