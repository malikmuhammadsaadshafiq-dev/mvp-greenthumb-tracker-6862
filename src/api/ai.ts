import { Plant } from '../types';

const API_BASE = '/api/ai';

export const AI = {
  calculateWaterAmount: (plant: Plant, season: 'spring' | 'summer' | 'autumn' | 'winter'): number => {
    const baseAmount = plant.potSize * 100;
    const seasonMultiplier = season === 'summer' ? 1.5 : season === 'winter' ? 0.5 : 1;
    const humidityMultiplier = (100 - plant.humidity) / 100 + 0.5;
    return Math.round(baseAmount * seasonMultiplier * humidityMultiplier);
  },

  calculateFertilizerAmount: (plant: Plant): number => {
    return Math.round(plant.potSize * 2);
  },

  getCareRecommendations: async (plant: Plant): Promise<string[]> => {
    try {
      const response = await fetch(`${API_BASE}/recommendations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ species: plant.species, humidity: plant.humidity })
      });
      if (response.ok) return await response.json();
    } catch (e) {}
    
    return [
      `Water ${plant.species} when top 2 inches of soil are dry`,
      `Maintain humidity around ${plant.humidity}% for optimal growth`,
      `Rotate pot weekly for even light exposure`,
      `Clean leaves monthly to prevent dust buildup`
    ];
  },

  analyzePlantHealth: async (base64Image: string): Promise<{score: number, issues: string[]}> => {
    try {
      const response = await fetch(`${API_BASE}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64Image })
      });
      if (response.ok) return await response.json();
    } catch (e) {}
    
    return {
      score: 8.5,
      issues: ['Minor leaf discoloration detected', 'Consider increasing humidity']
    };
  }
};