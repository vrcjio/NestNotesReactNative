import AsyncStorage from "@react-native-async-storage/async-storage";

export const setLocalData = async (key, data) => {
  try {
    const jsonValue = JSON.stringify(data);
    await AsyncStorage.setItem(key, jsonValue);
    console.log("Data Saved!");
  } catch (error) {
    console.log("Save Error is: ", e);
  }
};

export const getLocalData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    console.log("Successfully saved!");
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.log("Reading Error: ", e);
  }
};
