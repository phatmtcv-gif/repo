import { useEffect } from 'react';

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
        <svg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
          <path
            d='M20.1932 12.999C21.8501 15.8688 20.8668 19.5383 17.9971 21.1952C15.1273 22.852 11.4578 21.8688 9.80094 18.999M20.1932 12.999C18.5364 10.1293 14.8668 9.14604 11.9971 10.8029C9.12734 12.4597 8.14409 16.1293 9.80094 18.999M20.1932 12.999L9.80094 18.999'
            stroke='currentColor'
            strokeWidth='2'
          />
          <path
            d='M10.0428 5.54202L15.1277 2.53739C16.9999 1.43112 19.3939 2.08763 20.4749 4.00375C21.3433 5.54314 21.1 7.42719 20 8.68218M10.0428 5.54202L4.95785 8.54665C3.08562 9.65292 2.44415 12.1031 3.52508 14.0192C4.17498 15.1712 5.29955 15.868 6.49999 16M10.0428 5.54202L12.5 9.74998'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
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
