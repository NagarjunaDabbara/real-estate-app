import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProperties } from '../services/api';

const HomePage = () => {
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        console.log("FETCHING PROPERTIES...");
        const data = await getProperties();
        
        console.log("DATA RECEIVED FROM API:", data);
        
        // Safety check: Only set if it's actually an array
        if (Array.isArray(data)) {
          setProperties(data);
        } else {
          console.error("API did not return an array! It returned:", data);
          setProperties([]);
        }
      } catch (err) {
        console.error("API ERROR:", err.message);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (isLoading) return <div className="container">Loading properties...</div>;
  if (error) return <div className="container" style={{color: 'red'}}>{error}</div>;

  return (
    <div className="container">
      <h1>Available Properties 🏠</h1>
      
      {properties.length === 0 ? (
        <p>No properties yet. Add one via the API!</p>
      ) : (
        <div className="property-grid">
          {properties.map((property) => (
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

export default HomePage;