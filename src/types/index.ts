export interface Plant {
  id: string;
  name: string;
  species: string;
  image: string | null;
  potSize: number;
  humidity: number;
  lastWatered: string | null;
  lastFertilized: string | null;
  careRequirements: {
    waterFrequency: number;
    fertilizerFrequency: number;
    lightNeeds: 'low' | 'medium' | 'high';
  };
  createdAt: string;
}

export interface CareLog {
  id: string;
  plantId: string;
  timestamp: string;
  type: 'water' | 'fertilizer' | 'pruning' | 'pest' | 'other';
  notes: string;
  photo: string | null;
  amount?: number;
}

export interface GrowthRecord {
  id: string;
  plantId: string;
  date: string;
  photo: string | null;
  leafCount: number;
  height: number;
  healthScore: number;
}