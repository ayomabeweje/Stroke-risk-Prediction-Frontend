const API_URL = 'http://localhost:5001';

// === Authentication ===
export const loginUser = async (credentials) => {
  try {
    console.log("Called", credentials)
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    const data = await response.json();

    if (!response.ok) {
      return { success: false, error: data.detail || 'Login failed' };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, error: 'Network error or server is unreachable' };
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    if (!response.ok) throw new Error('Registration failed');

    return await response.json();
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

// === Stroke Prediction ===
export const makePrediction = async (healthParameters) => {
  try {
    const response = await fetch(`${API_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(healthParameters),
    });

    if (!response.ok) throw new Error('Prediction failed');

    return await response.json();
  } catch (error) {
    console.error('Prediction error:', error);
    throw error;
  }
};


export const fetchPredictions = async (userId) => {
  try {
    const response = await fetch(`${API_URL}/predictions?user_id=${userId}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) throw new Error('Failed to fetch predictions');

    return await response.json();
  } catch (error) {
    console.error('Fetch predictions error:', error);
    throw error;
  }
};

// === Health Data ===
export const saveGlucoseReading = async (readingData) => {
  try {
    const response = await fetch(`${API_URL}/glucose-readings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(readingData),
    });

    if (!response.ok) throw new Error('Failed to save glucose reading');

    return await response.json();
  } catch (error) {
    console.error('Save glucose reading error:', error);
    throw error;
  }
};

export const getUserGlucoseReadings = async (userId, timeRange = 'today') => {
  try {
    const response = await fetch(`${API_URL}/glucose-readings?user_id=${userId}&timeRange=${timeRange}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) throw new Error('Failed to fetch glucose readings');

    return await response.json();
  } catch (error) {
    console.error('Fetch glucose readings error:', error);
    throw error;
  }
};

export const getUserHealthData = async (userId) => {
  try {
    const response = await fetch(`${API_URL}/health-data?user_id=${userId}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) throw new Error('Failed to fetch health data');

    return await response.json();
  } catch (error) {
    console.error('Fetch health data error:', error);
    throw error;
  }
};

// === Export Sets ===
export const authService = {
  login: loginUser,
  register: registerUser,
  logout: () => localStorage.removeItem('token'),
};

export const predictionService = {
  makePrediction,
  getUserPredictions: fetchPredictions, // alias added here
};

export const healthDataService = {
  saveGlucoseReading,
  getUserGlucoseReadings,
  getUserHealthData,
};

export default {
  loginUser,
  registerUser,
  makePrediction,
  fetchPredictions,
  saveGlucoseReading,
  getUserGlucoseReadings,
  getUserHealthData,
};
