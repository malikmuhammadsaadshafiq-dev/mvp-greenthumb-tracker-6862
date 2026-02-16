import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  RefreshControl, 
  TouchableOpacity,
  ActivityIndicator 
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Storage } from '../utils/storage';
import { Plant } from '../types';
import PlantCard from '../components/PlantCard';
import EmptyState from '../components/EmptyState';
import BentoCard from '../components/BentoCard';
import { NavigationProps } from '../navigation/AppNavigator';
import { dummyPlants } from '../constants/dummyData';

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProps>();
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({ total: 0, needsWater: 0, healthy: 0 });

  const calculateStats = (data: Plant[]) => {
    const needsWater = data.filter(p => {
      if (!p.lastWatered) return true;
      const days = Math.floor((Date.now() - new Date(p.lastWatered).getTime()) / (1000 * 60 * 60 * 24));
      return days >= p.careRequirements.waterFrequency;
    }).length;
    
    setStats({
      total: data.length,
      needsWater,
      healthy: data.length - needsWater
    });
  };

  const loadData = async () => {
    try {
      const data = await Storage.getPlants();
      if (data.length === 0) {
        for (const plant of dummyPlants) {
          await Storage.savePlant(plant);
        }
        setPlants(dummyPlants);
        calculateStats(dummyPlants);
      } else {
        setPlants(data);
        calculateStats(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#a78bfa" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#a78bfa" />
        }
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.title}>My Garden</Text>
        
        <View style={styles.bentoContainer}>
          <View style={styles.row}>
            <BentoCard size="wide" style={styles.statCard}>
              <Text style={styles.statNumber}>{stats.total}</Text>
              <Text style={styles.statLabel}>Total Plants</Text>
            </BentoCard>
            <BentoCard size="small" style={[styles.statCard, styles.accentCard]}>
              <Ionicons name="water" size={24} color="#a78bfa" />
              <Text style={styles.statNumberSmall}>{stats.needsWater}</Text>
              <Text style={styles.statLabel}>Need Water</Text>
            </BentoCard>
          </View>
          <View style={styles.row}>
            <BentoCard size="small" style={styles.statCard}>
              <Ionicons name="heart" size={24} color="#4ade80" />
              <Text style={styles.statNumberSmall}>{stats.healthy}</Text>
              <Text style={styles.statLabel}>Healthy</Text>
            </BentoCard>
            <BentoCard size="wide" style={styles.statCard}>
              <Text style={styles.tipText}>Tip: Check humidity levels for tropical plants</Text>
            </BentoCard>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Your Plants</Text>
        
        {plants.length === 0 ? (
          <EmptyState
            icon="leaf-outline"
            message="No plants yet. Start your indoor garden!"
            buttonText="Add your first plant"
            onPress={() => navigation.navigate('AddPlant')}
          />
        ) : (
          <View style={styles.plantsGrid}>
            {plants.map((plant, index) => (
              <PlantCard
                key={plant.id}
                plant={plant}
                index={index}
                onPress={() => navigation.navigate('PlantDetail', { plantId: plant.id })}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('AddPlant')}
      >
        <Ionicons name="add" size={28} color="#000" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0a0a',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 24,
  },
  bentoContainer: {
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    marginHorizontal: -6,
  },
  statCard: {
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 100,
  },
  accentCard: {
    borderColor: 'rgba(167, 139, 250, 0.3)',
  },
  statNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  statNumberSmall: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
  },
  tipText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
    marginTop: 8,
  },
  plantsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});