import { setStoreStorage } from "@helu/stores/persist";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

/** The session (access + refresh token) lives in the Keychain/Keystore; AsyncStorage is a plain file that goes into backups. */
const SECURE_KEYS = new Set(["auth-store"]);

/** Reads the session from the keychain; a session saved by an older build in AsyncStorage moves over once, so nobody is logged out. */
async function getSecure(key: string): Promise<string | null> {
    const value = await SecureStore.getItemAsync(key);
    if (value !== null) return value;
    const legacy = await AsyncStorage.getItem(key);
    if (legacy === null) return null;
    await SecureStore.setItemAsync(key, legacy);
    await AsyncStorage.removeItem(key);
    return legacy;
}

const storageAdapter = {
    getItem: (key: string) => (SECURE_KEYS.has(key) ? getSecure(key) : AsyncStorage.getItem(key)),
    setItem: (key: string, value: string) =>
        SECURE_KEYS.has(key) ? SecureStore.setItemAsync(key, value) : AsyncStorage.setItem(key, value),
    removeItem: (key: string) =>
        SECURE_KEYS.has(key) ? SecureStore.deleteItemAsync(key) : AsyncStorage.removeItem(key),
};

setStoreStorage(storageAdapter);
