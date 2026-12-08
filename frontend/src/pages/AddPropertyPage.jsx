import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { createProperty } from '../services/api';

const AddPropertyPage = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    address: '',
    propertyType: 'House',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // If no user is logged in, block them from seeing the form
  if (!user) {
    return <div className="container"><p style={{ color: 'red' }}>You must be logged in to add a property.</p></div>;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Convert price to a number before sending
      const propertyData = { ...formData, price: Number(formData.price) };
      
      // Call API with the form data and the user's token
      await createProperty(propertyData, user.token);
      
      // Redirect to home page on success
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="add-prop-container">
      <h2>Add a New Property 🏠</h2>
      {error && <p style={{ color: 'red', marginBottom: '15px', textAlign: 'center' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
        <input 
          type="text" 
          name="title" 
          placeholder="Property Title" 
          value={formData.title} 
          onChange={handleChange} 
          required 
        />
        
        <textarea 
          name="description" 
          placeholder="Description" 
          value={formData.description} 
          onChange={handleChange} 
          required 
          style={{ minHeight: '100px', resize: 'vertical' }} 
        />
        
        <input 
          type="number" 
          name="price" 
          placeholder="Price (e.g. 350000)" 
          value={formData.price} 
          onChange={handleChange} 
          required 
        />
        
        <input 
          type="text" 
          name="address" 
          placeholder="Address" 
          value={formData.address} 
          onChange={handleChange} 
          required 
        />
        
        <select 
          name="propertyType" 
          value={formData.propertyType} 
          onChange={handleChange}
        >
          <option value="House">House</option>
          <option value="Apartment">Apartment</option>
          <option value="Condo">Condo</option>
        </select>

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Adding...' : 'Add Property'}
        </button>
      </form>
    </div>
  );
};

export default AddPropertyPage;