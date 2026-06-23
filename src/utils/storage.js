import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'TODO_APP_DATA';

export const saveTodos = async todos => {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(todos),
    );
  } catch (error) {
    console.log(
      'Save Error:',
      error,
    );
  }
};

export const loadTodos = async () => {
  try {
    const data =
      await AsyncStorage.getItem(
        STORAGE_KEY,
      );

    return data
      ? JSON.parse(data)
      : [];
  } catch (error) {
    console.log(
      'Load Error:',
      error,
    );

    return [];
  }
};

export const clearTodos = async () => {
  try {
    await AsyncStorage.removeItem(
      STORAGE_KEY,
    );
  } catch (error) {
    console.log(
      'Clear Error:',
      error,
    );
  }
};