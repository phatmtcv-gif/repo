import React, { useState } from 'react';

import { GOOGLE_MAPS_API_KEY } from '@/utils';

import { APIProvider } from '@vis.gl/react-google-maps';

import HeroSection from './components/HeroSection/HeroSection';
import SearchSection from './components/SearchSection/SearchSection';

const FindPharmacies = () => {
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [distance, setDistance] = useState<number>(1);

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY} onLoad={() => console.log('Maps API loaded')}>
      <HeroSection />
      <SearchSection
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        distance={distance}
        setDistance={setDistance}
      />
    </APIProvider>
  );
};

export default FindPharmacies;
