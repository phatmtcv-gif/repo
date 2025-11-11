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
}

function Markers({ locations }: { locations: Location[] }) {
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
        <AdvancedMarker key={loc.id} position={loc.coordinates} title={loc.name}>
          <img
            src={
              index === 0
                ? 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'
                : 'http://maps.google.com/mapfiles/ms/icons/yellow-dot.png'
            }
            alt={loc.name}
          />
        </AdvancedMarker>
      ))}
    </>
  );
}

function DefaultZone({ center, radius = 10000 }: { center: { lat: number; lng: number }; radius?: number }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const circle = new window.google.maps.Circle({
      strokeColor: '#4285F4',
      strokeOpacity: 0.8,
      strokeWeight: 2,
      fillColor: '#4285F4',
      fillOpacity: 0.15,
      map,
      center,
      radius // radius in meters (10km default)
    });

    return () => {
      circle.setMap(null);
    };
  }, [map, center, radius]);

  return null;
}

export default function MapComponent({ locations, defaultZoom = 100, className }: MapComponentProps) {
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
        <DefaultZone center={defaultCenter} radius={10000} />
        {locations && <Markers locations={locations} />}
      </Map>
    </div>
  );
}
