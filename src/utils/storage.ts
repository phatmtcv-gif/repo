export const getLocalStorage = <T>(keyName: string, defaultValue: T): T => {
  try {
    const value = window.localStorage.getItem(keyName);
    if (value) {
      return JSON.parse(value);
    } else {
      window.localStorage.setItem(keyName, JSON.stringify(defaultValue));
      return defaultValue;
    }
  } catch (err) {
    console.error(err);
    return defaultValue;
  }
};

export const setLocalStorage = <T>(keyName: string, value: T): void => {
  try {
    window.localStorage.setItem(keyName, JSON.stringify(value));
  } catch (err) {
    console.error(err);
  }
};

export const removeLocalStorage = (keyName: string): void => {
  try {
    window.localStorage.removeItem(keyName);
  } catch (err) {
    console.error(err);
  }
};

export interface RememberMeData {
  phone: string;
  role: string;
}
