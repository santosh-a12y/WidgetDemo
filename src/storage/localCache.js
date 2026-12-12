import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_KEY_PREFIX = '@auction_cache_';

export const saveToCache = async (key, data) => {
  try {
    const cacheData = {
      timestamp: new Date().getTime(),
      data: data,
    };
    await AsyncStorage.setItem(`${CACHE_KEY_PREFIX}${key}`, JSON.stringify(cacheData));
  } catch (error) {
    console.error('Cache Save Error:', error);
  }
};

export const getFromCache = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(`${CACHE_KEY_PREFIX}${key}`);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Cache Get Error:', error);
    return null;
  }
};

export const clearCache = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const cacheKeys = keys.filter(key => key.startsWith(CACHE_KEY_PREFIX));
    await AsyncStorage.multiRemove(cacheKeys);
  } catch (error) {
    console.error('Cache Clear Error:', error);
  }
};
