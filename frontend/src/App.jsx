import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun,
  Moon,
  DollarSign,
  Calendar,
  Maximize2,
  BedDouble,
  Users,
  Activity,
  MapPin,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  Home,
  TrendingUp
} from 'lucide-react';

const Logo = () => (
  <svg className="house-chart-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '32px', height: '32px' }}>
    {/* House contour */}
    <path d="M3 21h18M5 21V11M19 21V11" />
    {/* Trend line forming the roof */}
    <path d="M2 12l7-5 5 3 8-7" />
    {/* Arrowhead */}
    <path d="M17 3h5v5" />
  </svg>
);

const floatingItems = [
  { id: 1, icon: <Home size={24} />, left: '8%', delay: '0s', duration: '22s' },
  { id: 2, icon: <DollarSign size={18} />, left: '20%', delay: '4s', duration: '18s' },
  { id: 3, icon: <TrendingUp size={28} />, left: '35%', delay: '1s', duration: '26s' },
  { id: 4, icon: <MapPin size={22} />, left: '48%', delay: '7s', duration: '20s' },
  { id: 5, icon: <Home size={32} />, left: '62%', delay: '3s', duration: '30s' },
  { id: 6, icon: <DollarSign size={22} />, left: '78%', delay: '9s', duration: '24s' },
  { id: 7, icon: <Sparkles size={16} />, left: '92%', delay: '12s', duration: '16s' },
  { id: 8, icon: <MapPin size={26} />, left: '15%', delay: '11s', duration: '23s' },
  { id: 9, icon: <Home size={20} />, left: '28%', delay: '6s', duration: '19s' },
  { id: 10, icon: <TrendingUp size={22} />, left: '55%', delay: '15s', duration: '28s' },
  { id: 11, icon: <DollarSign size={26} />, left: '70%', delay: '2s', duration: '21s' },
  { id: 12, icon: <Sparkles size={20} />, left: '85%', delay: '5s', duration: '17s' },
];

const BackgroundAnimation = () => (
  <div className="bg-animations-container">
    {floatingItems.map(item => (
      <div
        key={item.id}
        className="floating-element"
        style={{
          left: item.left,
          animationDelay: item.delay,
          animationDuration: item.duration
        }}
      >
        {item.icon}
      </div>
    ))}
  </div>
);

const presets = {
  sf: { MedInc: 10.5, HouseAge: 20, AveRooms: 6.5, AveBedrms: 1.0, Population: 800, AveOccup: 2.8, Latitude: 37.44, Longitude: -122.16 },
  la: { MedInc: 8.0, HouseAge: 30, AveRooms: 6.0, AveBedrms: 1.1, Population: 1500, AveOccup: 2.5, Latitude: 34.02, Longitude: -118.49 },
  cv: { MedInc: 3.2, HouseAge: 15, AveRooms: 5.2, AveBedrms: 1.0, Population: 2500, AveOccup: 3.2, Latitude: 36.73, Longitude: -119.78 }
};

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [activePreset, setActivePreset] = useState(null);
  const [pulseFields, setPulseFields] = useState(false);

  // Form input states
  const [inputs, setInputs] = useState({
    MedInc: '',
    HouseAge: '',
    AveRooms: '',
    AveBedrms: '',
    Population: '',
    AveOccup: '',
    Latitude: '',
    Longitude: ''
  });

  // Result state variables
  const [status, setStatus] = useState('idle'); // 'idle', 'loading', 'success', 'error'
  const [prediction, setPrediction] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Handle Theme switching
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleInputChange = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: value }));
    setActivePreset(null); // Reset active preset if user edits manually
  };

  const applyPreset = (key) => {
    setActivePreset(key);
    setInputs({ ...presets[key] });
    setPulseFields(true);
    setTimeout(() => setPulseFields(false), 600);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');
    setPrediction(null);

    // Build payload and parse values to floats
    const payload = {};
    for (const key in inputs) {
      payload[key] = parseFloat(inputs[key]);
    }

    try {
      const backendUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${backendUrl}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.status === 'success') {
        setPrediction(data.estimated_value_usd);
        setStatus('success');
      } else {
        setErrorMessage(data.detail || 'Prediction failed. Engine operational error.');
        setStatus('error');
      }
    } catch (err) {
      console.error('API Error:', err);
      setErrorMessage('Valuation service offline. Ensure Python server.py is running on port 8000.');
      setStatus('error');
    }
  };

  // Input Field Helper Configuration
  const formFieldsConfig = [
    { id: 'MedInc', label: 'Median Income', helper: '(in $10k, e.g. 5.5 = $55,000)', icon: <DollarSign />, placeholder: 'e.g. 5.5' },
    { id: 'HouseAge', label: 'House Age', helper: '(Years)', icon: <Calendar />, placeholder: 'e.g. 25' },
    { id: 'AveRooms', label: 'Avg Rooms', helper: '(Per household)', icon: <Maximize2 />, placeholder: 'e.g. 6.0' },
    { id: 'AveBedrms', label: 'Avg Bedrooms', helper: '(Per household)', icon: <BedDouble />, placeholder: 'e.g. 1.0' },
    { id: 'Population', label: 'Block Population', helper: '(People in neighborhood)', icon: <Users />, placeholder: 'e.g. 1200' },
    { id: 'AveOccup', label: 'Avg Occupancy', helper: '(Members per household)', icon: <Activity />, placeholder: 'e.g. 3.0' },
    { id: 'Latitude', label: 'Latitude', helper: '(CA Coords: 32.5 to 42.0)', icon: <MapPin />, placeholder: 'e.g. 37.88' },
    { id: 'Longitude', label: 'Longitude', helper: '(CA Coords: -124.5 to -114.0)', icon: <MapPin />, placeholder: 'e.g. -122.23' }
  ];

  return (
    <>
      {/* Background Orbs */}
      <div className="glow-orb glow-1"></div>
      <div className="glow-orb glow-2"></div>
      <BackgroundAnimation />

      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-brand">
          <span className="logo-container">
            <Logo />
          </span>
          <span className="brand-name">HPPM</span>
        </div>
        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>

      {/* Main Container */}
      <motion.div
        className="app-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <header className="app-header">
          <h1>California Valuation Engine</h1>
          <p>Real-time property appraisal driven by advanced Machine Learning</p>
        </header>

        {/* Preset Selector */}
        <section className="presets-container">
          <div className="presets-header">
            <Sparkles size={16} />
            <span>Click to Load Quick Presets</span>
          </div>
          <div className="preset-buttons">
            <button
              type="button"
              className={`preset-btn ${activePreset === 'sf' ? 'active' : ''}`}
              onClick={() => applyPreset('sf')}
            >
              <span className="preset-dot sf-dot"></span> Silicon Valley Luxury
            </button>
            <button
              type="button"
              className={`preset-btn ${activePreset === 'la' ? 'active' : ''}`}
              onClick={() => applyPreset('la')}
            >
              <span className="preset-dot la-dot"></span> LA Coastal Suburb
            </button>
            <button
              type="button"
              className={`preset-btn ${activePreset === 'cv' ? 'active' : ''}`}
              onClick={() => applyPreset('cv')}
            >
              <span className="preset-dot cv-dot"></span> Central Valley Rural
            </button>
          </div>
        </section>

        {/* Input Form */}
        <form id="price-form" onSubmit={handleSubmit}>
          {formFieldsConfig.map(field => (
            <div key={field.id} className="form-group">
              <label htmlFor={field.id}>
                <span>{field.label}</span>
                <span className="helper-text">{field.helper}</span>
              </label>
              <div className="input-wrapper">
                <span className="input-icon">{field.icon}</span>
                <input
                  type="number"
                  step="any"
                  id={field.id}
                  required
                  placeholder={field.placeholder}
                  value={inputs[field.id]}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  className={pulseFields ? 'pulse-highlight' : ''}
                />
              </div>
            </div>
          ))}

          <motion.button
            type="submit"
            className="submit-btn"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <span>Run Valuation Predictor</span>
            <ArrowRight />
          </motion.button>
        </form>

        {/* Results / Status Card */}
        <div className="result-container">
          <AnimatePresence mode="wait">
            {status === 'loading' && (
              <motion.div
                className="status-card loading"
                key="loading"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <div className="loading-spinner"></div>
                <div className="loading-text">Computing spatial coefficients and valuation vector...</div>
              </motion.div>
            )}

            {status === 'success' && prediction !== null && (
              <motion.div
                className="status-card success"
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
              >
                <div className="success-badge">
                  <Sparkles size={12} />
                  <span>XGBoost Pipeline Success</span>
                </div>
                <div className="price-title">Estimated Market Valuation</div>
                <div className="price-display">
                  {prediction.toLocaleString('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    maximumFractionDigits: 0
                  })}
                </div>

                <div className="metrics-summary">
                  <div className="metric-item">
                    <span className="metric-label">Income Index</span>
                    <span className="metric-val">{inputs.MedInc}</span>
                  </div>
                  <div className="metric-item">
                    <span className="metric-label">House Age</span>
                    <span className="metric-val">{inputs.HouseAge} yrs</span>
                  </div>
                  <div className="metric-item">
                    <span className="metric-label">Occupancy Ratio</span>
                    <span className="metric-val">{parseFloat(inputs.AveOccup).toFixed(2)}</span>
                  </div>
                </div>
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div
                className="status-card error"
                key="error"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <div className="error-icon-container">
                  <AlertTriangle />
                </div>
                <div className="error-message">{errorMessage}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}
