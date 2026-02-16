import AsyncStorage from '@react-native-async-storage/async-storage';
import { Plant, CareLog, GrowthRecord } from '../types';

const PLANTS_KEY = '@greenthumb_plants';
const CARE_LOGS_KEY = '@greenthumb_carelogs';
const GROWTH_KEY = '@greenthumb_growth';

export const Storage = {
  getPlants: async (): Promise<Plant[]> => {
    try {
      const data = await AsyncStorage.getItem(PLANTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading plants:', error);
      return [];
    }
  },

  savePlant: async (plant: Plant): Promise<void> => {
    try {
      const plants = await Storage.getPlants();
      const existing = plants.findIndex(p => p.id === plant.id);
      if (existing >= 0) {
        plants[existing] = plant;
      } else {
        plants.push(plant);
      }
      await AsyncStorage.setItem(PLANTS_KEY, JSON.stringify(plants));
    } catch (error) {
      console.error('Error saving plant:', error);
      throw error;
    }
  },

  deletePlant: async (id: string): Promise<void> => {
    try {
      const plants = await Storage.getPlants();
      const filtered = plants.filter(p => p.id !== id);
      await AsyncStorage.setItem(PLANTS_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting plant:', error);
      throw error;
    }
  },

  getCareLogs: async (plantId?: string): Promise<CareLog[]> => {
    try {
      const data = await AsyncStorage.getItem(CARE_LOGS_KEY);
      const logs = data ? JSON.parse(data) : [];
      return plantId ? logs.filter((l: CareLog) => l.plantId === plantId) : logs;
    } catch (error) {
      console.error('Error loading care logs:', error);
      return [];
    }
  },

  saveCareLog: async (log: CareLog): Promise<void> => {
    try {
      const logs = await Storage.getCareLogs();
      logs.push(log);
      await AsyncStorage.setItem(CARE_LOGS_KEY, JSON.stringify(logs));
    } catch (error) {
      console.error('Error saving care log:', error);
      throw error;
    }
  },

  deleteCareLog: async (id: string): Promise<void> => {
    try {
      const logs = await Storage.getCareLogs();
      const filtered = logs.filter(l => l.id !== id);
      await AsyncStorage.setItem(CARE_LOGS_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting care log:', error);
      throw error;
    }
  },

  getGrowthRecords: async (plantId: string): Promise<GrowthRecord[]> => {
    try {
      const data = await AsyncStorage.getItem(GROWTH_KEY);
      const records = data ? JSON.parse(data) : [];
      return records.filter((r: GrowthRecord) => r.plantId === plantId);
    } catch (error) {
      console.error('Error loading growth records:', error);
      return [];
    }
  },

  saveGrowthRecord: async (record: GrowthRecord): Promise<void> => {
    try {
      const allData = await AsyncStorage.getItem(GROWTH_KEY);
      const all = allData ? JSON.parse(allData) : [];
      all.push(record);
      await AsyncStorage.setItem(GROWTH_KEY, JSON.stringify(all));
    } catch (error) {
      console.error('Error saving growth record:', error);
      throw error;
    }
  }
};