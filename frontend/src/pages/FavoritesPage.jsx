import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getUserFavorites } from '../services/api';

const FavoritesPage = () => {
  const { user } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFavorites = async () => {
      if (!user) return; // Stop if not logged in
      
      try {
        const data = await getUserFavorites(user.token);
        setFavorites(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFavorites();
  }, [user]);

  if (!user) {
    return (
      <div className="container">
        <p>Please <Link to="/login">login</Link> to view your favorites.</p>
      </div>
    );
  }

  if (isLoading) return <div className="container">Loading favorites...</div>;
  if (error) return <div className="container" style={{ color: 'red' }}>{error}</div>;

  return (
    <div className="container">
      <h1>My Favorite Properties ❤️</h1>
      
      {favorites.length === 0 ? (
        <p>You haven't saved any properties yet. Go browse the <Link to="/">catalog</Link>!</p>
      ) : (
        <div className="property-grid">
          {favorites.map((property) => (
            <Link to={`/property/${property._id}`} key={property._id} className="property-card">
              <img 
                src={`https://picsum.photos/seed/${property._id}/400/300`} 
                alt={property.title} 
                className="property-image"
              />
              <div className="property-info">
                <h3 className="property-title">{property.title}</h3>
                <p className="property-price">${property.price.toLocaleString()}</p>
                <p className="property-address">{property.address}</p>
                <span className="property-type">{property.propertyType}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;