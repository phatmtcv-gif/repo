import { Input, Select, Tabs } from 'antd';
import { useState } from 'react';

import MapComponent from '../../../components/MapComponent/MapComponent';
import LocationList from '../LocationList/LocationList';
import styles from './SearchSection.module.scss';

interface SearchSectionProps {
  selectedLocation: string;
  setSelectedLocation: (location: string) => void;
  distance: number;
  setDistance: (distance: number) => void;
}

export default function SearchSection({
  selectedLocation,
  setSelectedLocation,
  distance,
  setDistance
}: SearchSectionProps) {
  const [activeTab, setActiveTab] = useState('map');

  const mockLocations = [
    {
      id: 1,
      name: '3 MIÊN NGỌC HÀ',
      address: 'Biên Hòa',
      phone: '0356316477',
      coordinates: { lat: 10.9472, lng: 106.8428 }
    },
    {
      id: 2,
      name: 'BÁC SĨ HÀ',
      address: 'Giồng Riêng',
      phone: '0919180613',
      coordinates: { lat: 10.3667, lng: 105.4333 }
    },
    {
      id: 3,
      name: 'BÁC SĨ HIỀN',
      address: 'An Minh',
      phone: '0911888884',
      coordinates: { lat: 9.7833, lng: 104.75 }
    }
  ];

  return (
    <section className={styles.searchSection}>
      <div className={styles.container}>
        <div className={styles.searchContainer}>
          <div className={styles.sidebar}>
            <div className={styles.searchBox}>
              <label className={styles.label}>Search Location</label>
              <div className={styles.inputGroup}>
                <Input
                  placeholder='Enter a Location'
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className={styles.input}
                />
                <button className={styles.searchButton}>
                  <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                    <circle cx='11' cy='11' r='8'></circle>
                    <path d='m21 21-4.35-4.35'></path>
                  </svg>
                </button>
              </div>
            </div>

            <div className={styles.distanceBox}>
              <label className={styles.label}>Distance</label>
              <Select
                value={distance}
                onChange={setDistance}
                className={styles.select}
                options={[
                  { label: '1 Km', value: 1 },
                  { label: '5 Km', value: 5 },
                  { label: '10 Km', value: 10 },
                  { label: '20 Km', value: 20 }
                ]}
              />
            </div>

            <div className={styles.shopCount}>Number Of Shops: {mockLocations.length}</div>

            <LocationList locations={mockLocations} />
          </div>

          {/* Right Map Area */}
          <div className={styles.mapArea}>
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  key: 'map',
                  label: 'Bản đồ',
                  children: <MapComponent locations={mockLocations} />
                },
                {
                  key: 'about',
                  label: 'Vệ tinh',
                  children: <MapComponent locations={mockLocations} />
                }
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
