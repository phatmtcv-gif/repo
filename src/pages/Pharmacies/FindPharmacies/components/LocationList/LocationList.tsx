import { Button } from 'antd';

import { EnvironmentOutlined, PhoneOutlined } from '@ant-design/icons';

import styles from './LocationList.module.scss';

interface Location {
  id: number;
  name: string;
  address: string;
  phone: string;
  coordinates: { lat: number; lng: number };
}

interface LocationListProps {
  locations: Location[];
}

export default function LocationList({ locations }: LocationListProps) {
  return (
    <div className={styles.locationList}>
      {locations.map((location) => (
        <div key={location.id} className={styles.locationCard}>
          <h3 className={styles.locationName}>{location.name}</h3>

          <div className={styles.locationInfo}>
            <EnvironmentOutlined className={styles.icon} />
            <span>{location.address}</span>
          </div>

          <div className={styles.locationInfo}>
            <PhoneOutlined className={styles.icon} />
            <span>{location.phone}</span>
          </div>

          <Button type='primary' block className={styles.directionsButton}>
            Directions
          </Button>
        </div>
      ))}
    </div>
  );
}
