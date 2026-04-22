import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  TRANSACTIONS: '@expense_tracker_transactions',
  BUDGETS: '@expense_tracker_budgets',
  RECURRING: '@expense_tracker_recurring',
  SETTINGS: '@expense_tracker_settings',
  VERIFIED: '@expense_tracker_verified',
};

/**
 * Save data to AsyncStorage.
 */
export async function saveData(key, data) {
  try {
    const jsonValue = JSON.stringify(data);
    await AsyncStorage.setItem(key, jsonValue);
    return true;
  } catch (error) {
    console.error('Error saving data:', error);
    return false;
  }
}

/**
 * Load data from AsyncStorage.
 */
export async function loadData(key) {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error loading data:', error);
    return null;
  }
}

/**
 * Remove data from AsyncStorage.
 */
export async function removeData(key) {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing data:', error);
    return false;
  }
}

/**
 * Clear all app data.
 */
export async function clearAllData() {
  try {
    const keys = Object.values(STORAGE_KEYS);
    await AsyncStorage.multiRemove(keys);
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
}

export { STORAGE_KEYS };
