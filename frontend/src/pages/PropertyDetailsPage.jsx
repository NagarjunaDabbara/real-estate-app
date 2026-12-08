import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toggleFavorite } from '../services/api';

const API_URL = 'http://localhost:5000/api';

const PropertyDetailsPage = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  
  const [property, setProperty] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await fetch(`${API_URL}/properties/${id}`);
        if (!response.ok) throw new Error('Property not found');
        const data = await response.json();
        setProperty(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  const handleFavoriteClick = async () => {
    try {
      // Call the API to toggle the favorite
      await toggleFavorite(property._id, user.token);
      // Toggle the local state to change the button text
      setIsFavorited(!isFavorited);
    } catch (err) {
      alert(err.message);
    }
  };

  if (isLoading) return <div className="container">Loading property details...</div>;
  if (error) return <div className="container" style={{ color: 'red' }}>{error}</div>;
  if (!property) return null;

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to Properties</Link>
      
      <div className="details-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px' }}>
          <div>
            <h1>{property.title}</h1>
            <h2 className="details-price">${property.price.toLocaleString()}</h2>
          </div>
          
          {/* Only show the button if the user is logged in */}
          {user && (
            <button 
              onClick={handleFavoriteClick}
              style={{
                padding: '10px 20px',
                backgroundColor: isFavorited ? '#dc3545' : '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem'
              }}
            >
              {isFavorited ? '❤️ Remove Favorite' : '🤍 Save to Favorites'}
            </button>
          )}
        </div>
        
        <div className="details-box" style={{ marginTop: '20px' }}>
          <p><strong>Address:</strong> {property.address}</p>
          <p><strong>Type:</strong> {property.propertyType}</p>
        </div>

        <h3 style={{ marginTop: '30px' }}>Description</h3>
        <p style={{ marginTop: '10px', color: '#555', lineHeight: '1.6' }}>{property.description}</p>
      </div>
    </div>
  );
};

export default PropertyDetailsPage;