import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const lightingPresets = {
  morning: {
    id: 'morning',
    name: 'Morning Sun',
    subtitle: '8:00 AM • Crisp & Fresh',
    ambientColor: '#F9F5EB',
    ambientIntensity: 0.8,
    mainLightColor: '#FFE7BA',
    mainLightIntensity: 1.5,
    accentLightColor: '#95D5B2',
    accentLightIntensity: 0.9,
    rimLightColor: '#FAF0CA',
    rimLightIntensity: 1.0,
    fogColor: '#120F0D',
  },
  golden: {
    id: 'golden',
    name: 'Golden Hour',
    subtitle: '4:30 PM • Warm Amber',
    ambientColor: '#F8EDEB',
    ambientIntensity: 0.65,
    mainLightColor: '#F4A261',
    mainLightIntensity: 2.0,
    accentLightColor: '#E76F51',
    accentLightIntensity: 1.2,
    rimLightColor: '#D4A373',
    rimLightIntensity: 1.4,
    fogColor: '#170E0A',
  },
  evening: {
    id: 'evening',
    name: 'Velvet Dusk',
    subtitle: '8:00 PM • Candlelit Warmth',
    ambientColor: '#B08968',
    ambientIntensity: 0.45,
    mainLightColor: '#E29578',
    mainLightIntensity: 1.2,
    accentLightColor: '#8338EC',
    accentLightIntensity: 0.5,
    rimLightColor: '#FFB703',
    rimLightIntensity: 1.2,
    fogColor: '#0A0706',
  },
};

export const ThemeProvider = ({ children }) => {
  const [atmosphere, setAtmosphere] = useState('morning');
  const [steamEnabled, setSteamEnabled] = useState(true);
  const [particlesEnabled, setParticlesEnabled] = useState(true);

  const currentPreset = lightingPresets[atmosphere] || lightingPresets.morning;

  return (
    <ThemeContext.Provider
      value={{
        atmosphere,
        setAtmosphere,
        currentPreset,
        steamEnabled,
        setSteamEnabled,
        particlesEnabled,
        setParticlesEnabled,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeMood = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeMood must be used within a ThemeProvider');
  }
  return context;
};

