import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  TouchableOpacity,
  Alert,
  ActivityIndicator 
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Storage } from '../utils/storage';
import { AI } from '../api/ai';
import { Plant, CareLog } from '../types';
import BentoCard from '../components/BentoCard';
import { NavigationProps, RootStackParamList } from '../navigation/AppNavigator';
import { RouteProp } from '@react-navigation/native';
import { v4 as uuidv4 } from 'uuid';

type RouteProps = RouteProp<RootStackParamList, 'PlantDetail'>;

export default function PlantDetailScreen() {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProps>();
  const { plantId } = route.params;
  
  const [plant, setPlant] = useState<Plant | null>(null);
  const [careLogs, setCareLogs] = useState<CareLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [waterAmount, setWaterAmount] = useState(0);
  const [fertilizerAmount, setFertilizerAmount] = useState(0);

  useEffect(() => {
    loadPlant();
  }, [plantId]);

  const loadPlant = async () => {
    try {
      const plants = await Storage.getPlants();
      const found = plants.find(p => p.id === plantId);
      if (found) {
        setPlant(found);
        const season = 'spring';
        setWaterAmount(AI.calculateWaterAmount(found, season));
        setFertilizerAmount(AI.calculateFertilizerAmount(found));
        const logs = await Storage.getCareLogs(plantId);
        setCareLogs(logs.slice(-5).reverse());
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert('Delete Plant', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        await Storage.deletePlant(plantId);
        navigation.goBack();
      }}
    ]);
  };

  const handleWater = async () => {
    if (!plant) return;
    const log: CareLog = {
      id: uuidv4(),
      plantId: plant.id,
      timestamp: new Date().toISOString(),
      type: 'water',
      notes: `Watered with ${waterAmount}ml`,
      photo: null,
      amount: waterAmount
    };
    await Storage.saveCareLog(log);
    const updated = { ...plant, lastWatered: new Date().toISOString() };
    await Storage.savePlant(updated);
    setPlant(updated);
    setCareLogs([log, ...careLogs]);
  };

  const handleFertilize = async () => {
    if (!plant) return;
    const log: CareLog = {
      id: uuidv4(),
      plantId: plant.id,
      timestamp: new Date().toISOString(),
      type: 'fertilizer',
      notes: `Fertilized with ${fertilizerAmount}g`,
      photo: null,
      amount: fertilizerAmount
    };
    await Storage.saveCareLog(log);
    const updated = { ...plant, lastFertilized: new Date().toISOString() };
    await Storage.savePlant(updated);
    setPlant(updated);
    setCareLogs([log, ...careLogs]);
  };

  if (loading || !plant) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#a78bfa" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Animated.View entering={FadeIn}>
        {plant.image ? (
          <Image source={{ uri: plant.image }} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="leaf" size={80} color="#a78bfa" />
          </View>
        )}
      </Animated.View>

      <View style={styles.header}>
        <View>
          <Text style={styles.name}>{plant.name}</Text>
          <Text style={styles.species}>{plant.species}</Text>
        </View>
        <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
          <Ionicons name="trash" size={24} color="#ef4444" />
        </TouchableOpacity>
      </View>

      <View style={styles.bentoGrid}>
        <BentoCard size="wide">
          <Text style={styles.cardLabel}>Pot Size</Text>
          <Text style={styles.cardValue}>{plant.potSize}"</Text>
        </BentoCard>
        <BentoCard size="small">
          <Text style={styles.cardLabel}>Humidity</Text>
          <Text style={styles.cardValue}>{plant.humidity}%</Text>
        </BentoCard>
        <BentoCard size="small">
          <Text style={styles.cardLabel}>Light</Text>
          <Text style={styles.cardValue}>{plant.careRequirements.lightNeeds}</Text>
        </BentoCard>
        
        <BentoCard size="wide" style={styles.waterCard}>
          <View style={styles.calcRow}>
            <View>
              <Text style={styles.cardLabel}>Water Needed</Text>
              <Text style={styles.waterAmount}>{waterAmount}ml</Text>
            </View>
            <TouchableOpacity style={styles.actionBtn} onPress={handleWater}>
              <Ionicons name="water" size={20} color="#000" />
              <Text style={styles.actionBtnText}>Water</Text>
            </TouchableOpacity>
          </View>
        </BentoCard>

        <BentoCard size="wide" style={styles.fertCard}>
          <View style={styles.calcRow}>
            <View>
              <Text style={styles.cardLabel}>Fertilizer</Text>
              <Text style={styles.fertAmount}>{fertilizerAmount}g</Text>
            </View>
            <TouchableOpacity style={[styles.actionBtn, styles.fertBtn]} onPress={handleFertilize}>
              <Ionicons name="nutrition" size={20} color="#000" />
              <Text style={styles.actionBtnText}>Feed</Text>
            </TouchableOpacity>
          </View>
        </BentoCard>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Care</Text>
        <TouchableOpacity 
          style={styles.addLogBtn}
          onPress={() => navigation.navigate('CareLog', { plantId })}
        >
          <Text style={styles.addLogText}>+ Add Log</Text>
        </TouchableOpacity>
      </View>

      {careLogs.length === 0 ? (
        <Text style={styles.emptyText}>No care logs yet</Text>
      ) : (
        careLogs.map((log) => (
          <View key={log.id} style={styles.logItem}>
            <View style={styles.logIcon}>
              <Ionicons 
                name={log.type === 'water' ? 'water' : log.type === 'fertilizer' ? 'nutrition' : 'leaf'} 
                size={20} 
                color="#a78bfa" 
              />
            </View>
            <View style={styles.logContent}>
              <Text style={styles.logType}>{log.type}</Text>
              <Text style={styles.logNotes}>{log.notes}</Text>
              <Text style={styles.logDate}>
                {new Date(log.timestamp).toLocaleDateString()}
              </Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0a0a',
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 20,
    marginBottom: 20,
  },
  placeholder: {
    width: '100%',
    height: 250,
    backgroundColor: '#141414',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  species: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
  },
  deleteBtn: {
    padding: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: 12,
  },
  bentoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginBottom: 24,
  },
  cardLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 4,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  waterCard: {
    backgroundColor: 'rgba(167, 139, 250, 0.1)',
    borderColor: 'rgba(167, 139, 250, 0.3)',
  },
  fertCard: {
    backgroundColor: 'rgba(74, 222, 128, 0.1)',
    borderColor: 'rgba(74, 222, 128, 0.3)',
  },
  calcRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  waterAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#a78bfa',
  },
  fertAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4ade80',
  },
  actionBtn: {
    backgroundColor: '#a78bfa',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
  },
  fertBtn: {
    backgroundColor: '#4ade80',
  },
  actionBtnText: {
    color: '#000',
    fontWeight: '600',
  },
  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  addLogBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addLogText: {
    color: '#000',
    fontWeight: '600',
  },
  emptyText: {
    color: 'rgba(255,255,255,0.4)',
    textAlign: 'center',
    marginTop: 20,
  },
  logItem: {
    flexDirection: 'row',
    backgroundColor: '#141414',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  logIcon: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(167, 139, 250, 0.1)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logContent: {
    flex: 1,
  },
  logType: {
    color: '#fff',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  logNotes: {
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
    fontSize: 14,
  },
  logDate: {
    color: 'rgba(255,255,255,0.4)',
    marginTop: 4,
    fontSize: 12,
  },
});