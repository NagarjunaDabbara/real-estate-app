const API_URL = 'https://real-estate-backend-jd54.onrender.com/api';
export const loginUser = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Login failed');
  return data;
};

export const registerUser = async (name, email, password) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Registration failed');
  return data;
};

export const getProperties = async () => {
  const response = await fetch(`${API_URL}/properties`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to fetch properties');
  return data;
};

export const createProperty = async (propertyData, token) => {
  const response = await fetch(`${API_URL}/properties`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(propertyData),
  });
  
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to create property');
  return data;
};

export const toggleFavorite = async (propertyId, token) => {
  const response = await fetch(`${API_URL}/auth/favorites/${propertyId}`, {
    method: 'PUT',
    headers: { 
      'Authorization': `Bearer ${token}` 
    },
  });
  
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to toggle favorite');
  return data; 
};

export const getUserFavorites = async (token) => {
  // 1. Fetch the user's profile (which contains the savedProperties array)
  const response = await fetch(`${API_URL}/auth/me`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const user = await response.json();
  if (!response.ok) throw new Error(user.message || 'Failed to fetch user data');
  
  // 2. Fetch ALL properties
  const propResponse = await fetch(`${API_URL}/properties`);
  const allProperties = await propResponse.json();
  if (!propResponse.ok) throw new Error('Failed to fetch properties');

  // 3. Match the user's saved IDs with the full property data
  return allProperties.filter(prop => 
    user.savedProperties.some(savedId => String(savedId) === String(prop._id))
  );
};