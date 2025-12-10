import { useEffect } from 'react';

import { BacSiOiLogoImg } from '@/assets/images';

import { AdvancedMarker, Map, useMap } from '@vis.gl/react-google-maps';

import styles from './MapComponent.module.scss';

interface Location {
  id: number;
  name: string;
  address: string;
  phone: string;
  coordinates: { lat: number; lng: number };
}

interface MapComponentProps {
  locations?: Location[];
  defaultZoom?: number;
  className?: string;
  onMarkerClick?: (locationId: number) => void;
  selectedLocationId?: number | null;
}

function PharmacyMarker({ isFirst, isSelected }: { isFirst: boolean; isSelected?: boolean }) {
  return (
    <div className={styles.markerContainer}>
      <div
        className={`${styles.marker} ${isFirst ? styles.markerFirst : ''} ${isSelected ? styles.markerSelected : ''}`}
      >
        <img src={BacSiOiLogoImg} alt='BacSiOi' style={{ width: '42px', height: '42px', borderRadius: '50%' }} />
      </div>
    </div>
  );
}

function Markers({
  locations,
  onMarkerClick,
  selectedLocationId
}: {
  locations: Location[];
  onMarkerClick?: (locationId: number) => void;
  selectedLocationId?: number | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || locations.length === 0) return;

    const bounds = new window.google.maps.LatLngBounds();
    locations.forEach((loc) => bounds.extend(loc.coordinates));
    map.fitBounds(bounds);
  }, [map, locations]);

  return (
    <>
      {locations.map((loc, index) => (
        <AdvancedMarker
          key={loc.id}
          position={loc.coordinates}
          title={loc.name}
          onClick={() => onMarkerClick?.(loc.id)}
        >
          <PharmacyMarker isFirst={index === 0} isSelected={selectedLocationId === loc.id} />
        </AdvancedMarker>
      ))}
    </>
  );
}

export default function MapComponent({
  locations,
  defaultZoom = 100,
  className,
  onMarkerClick,
  selectedLocationId
}: MapComponentProps) {
  const defaultCenter = { lat: 10.7769, lng: 106.7009 };

  return (
    <div className={`${styles.mapContainer} ${className}`}>
      <Map
        mapId='my-map'
        defaultCenter={defaultCenter}
        defaultZoom={defaultZoom}
        gestureHandling='greedy'
        disableDefaultUI={false}
        style={{ width: '100%', height: '100%' }}
        mapTypeControl={false}
      >
        {locations && (
          <Markers locations={locations} onMarkerClick={onMarkerClick} selectedLocationId={selectedLocationId} />
        )}
      </Map>
    </div>
  );
}
