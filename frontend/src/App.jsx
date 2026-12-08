import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import AddPropertyPage from './pages/AddPropertyPage';

function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <nav className="navbar">
    <Link to="/">Home 🏠</Link>
    {user && <Link to="/add-property">Add Property ➕</Link>}
    {!user && <Link to="/login">Login</Link>}
    {!user && <Link to="/register">Register</Link>}
    {user && <button onClick={logout}>Logout ({user.name})</button>}
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/property/:id" element={<PropertyDetailsPage />} />
        <Route path="/add-property" element={<AddPropertyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;