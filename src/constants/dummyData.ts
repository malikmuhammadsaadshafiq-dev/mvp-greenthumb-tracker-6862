import { Plant } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const dummyPlants: Plant[] = [
  {
    id: uuidv4(),
    name: 'Monstera Deliciosa',
    species: 'Monstera deliciosa',
    image: null,
    potSize: 10,
    humidity: 60,
    lastWatered: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    lastFertilized: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    careRequirements: { waterFrequency: 7, fertilizerFrequency: 30, lightNeeds: 'medium' },
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'Fiddle Leaf Fig',
    species: 'Ficus lyrata',
    image: null,
    potSize: 12,
    humidity: 65,
    lastWatered: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    lastFertilized: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
    careRequirements: { waterFrequency: 10, fertilizerFrequency: 30, lightNeeds: 'high' },
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'Snake Plant',
    species: 'Sansevieria trifasciata',
    image: null,
    potSize: 8,
    humidity: 40,
    lastWatered: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    lastFertilized: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    careRequirements: { waterFrequency: 14, fertilizerFrequency: 60, lightNeeds: 'low' },
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'Pothos Marble Queen',
    species: 'Epipremnum aureum',
    image: null,
    potSize: 6,
    humidity: 55,
    lastWatered: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    lastFertilized: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    careRequirements: { waterFrequency: 7, fertilizerFrequency: 30, lightNeeds: 'medium' },
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'ZZ Plant',
    species: 'Zamioculcas zamiifolia',
    image: null,
    potSize: 10,
    humidity: 45,
    lastWatered: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    lastFertilized: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
    careRequirements: { waterFrequency: 21, fertilizerFrequency: 90, lightNeeds: 'low' },
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'Rubber Plant',
    species: 'Ficus elastica',
    image: null,
    potSize: 10,
    humidity: 50,
    lastWatered: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    lastFertilized: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    careRequirements: { waterFrequency: 7, fertilizerFrequency: 30, lightNeeds: 'medium' },
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'Peace Lily',
    species: 'Spathiphyllum',
    image: null,
    potSize: 8,
    humidity: 70,
    lastWatered: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    lastFertilized: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    careRequirements: { waterFrequency: 5, fertilizerFrequency: 30, lightNeeds: 'low' },
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'Spider Plant',
    species: 'Chlorophytum comosum',
    image: null,
    potSize: 6,
    humidity: 50,
    lastWatered: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    lastFertilized: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
    careRequirements: { waterFrequency: 7, fertilizerFrequency: 30, lightNeeds: 'medium' },
    createdAt: new Date().toISOString()
  }
];