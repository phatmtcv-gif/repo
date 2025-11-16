import { useIntl } from 'react-intl';

import { IconClock, IconMyLocation } from '@/assets/Icons';
import { STORAGE_LOCATION_HISTORY, STORAGE_PATIENT_LAT, STORAGE_PATIENT_LNG } from '@/utils/constants';
import { getLocalStorage, setLocalStorage } from '@/utils/storage';

import styles from './LocationHistoryDropdown.module.scss';

interface LocationHistoryItem {
  address: string;
  timestamp: number;
}

interface LocationHistoryDropdownProps {
  onSelect: (address: string) => void;
  onClose: () => void;
  onSelectCurrentLocation?: (lat: number, lng: number) => void;
}

export default function LocationHistoryDropdown({
  onSelect,
  onClose,
  onSelectCurrentLocation
}: LocationHistoryDropdownProps) {
  const { formatMessage } = useIntl();

  const patientLat = getLocalStorage<number>(STORAGE_PATIENT_LAT, 0);
  const patientLng = getLocalStorage<number>(STORAGE_PATIENT_LNG, 0);

  const locationHistory = getLocalStorage<LocationHistoryItem[]>(STORAGE_LOCATION_HISTORY, []);

  const handleSelect = (address: string) => {
    onSelect(address);
    onClose();
  };

  const handleSelectCurrentLocation = () => {
    if (onSelectCurrentLocation) {
      onSelectCurrentLocation(patientLat, patientLng);
    }
  };

  return (
    <div className={styles.dropdown}>
      <div className={styles.header} onClick={handleSelectCurrentLocation}>
        <IconMyLocation />
        <span className={styles.headerText}>{formatMessage({ id: 'location_history_title' })}</span>
      </div>
      {locationHistory.length > 0 && (
        <div className={styles.list}>
          {locationHistory.map((item, index) => (
            <div key={index} className={styles.item} onClick={() => handleSelect(item.address)}>
              <IconClock />
              <span className={styles.addressText}>{item.address}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export const addToLocationHistory = (address: string) => {
  const history = getLocalStorage<LocationHistoryItem[]>(STORAGE_LOCATION_HISTORY, []);

  const filteredHistory = history.filter((item) => item.address !== address);

  const newHistory = [{ address, timestamp: Date.now() }, ...filteredHistory].slice(0, 10);

  setLocalStorage(STORAGE_LOCATION_HISTORY, newHistory);
};
