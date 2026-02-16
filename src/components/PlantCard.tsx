import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Plant } from '../types';
import { Ionicons } from '@expo/vector-icons';

interface PlantCardProps {
  plant: Plant;
  onPress: () => void;
  index: number;
}

export default function PlantCard({ plant, onPress, index }: PlantCardProps) {
  const daysSinceWatered = plant.lastWatered 
    ? Math.floor((Date.now() - new Date(plant.lastWatered).getTime()) / (1000 * 60 * 60 * 24))
    : null;

  const needsWater = daysSinceWatered !== null && daysSinceWatered >= plant.careRequirements.waterFrequency;

  return (
    <Animated.View entering={FadeInUp.delay(index * 100)} style={styles.container}>
      <TouchableOpacity onPress={onPress} style={styles.card} activeOpacity={0.8}>
        {plant.image ? (
          <Image source={{ uri: plant.image }} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="leaf" size={40} color="#a78bfa" />
          </View>
        )}
        <View style={styles.info}>
          <Text style={styles.name}>{plant.name}</Text>
          <Text style={styles.species}>{plant.species}</Text>
          <View style={styles.footer}>
            {daysSinceWatered !== null ? (
              <View style={[styles.waterInfo, needsWater && styles.waterAlert]}>
                <Ionicons name="water" size={12} color={needsWater ? '#ef4444' : '#a78bfa'} />
                <Text style={[styles.waterText, needsWater && styles.waterAlertText]}>
                  {daysSinceWatered}d ago
                </Text>
              </View>
            ) : (
              <Text style={styles.noWater}>Not watered yet</Text>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '50%',
    padding: 6,
  },
  card: {
    backgroundColor: '#141414',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
    height: 200,
  },
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  placeholder: {
    width: '100%',
    height: 120,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  species: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
  },
  footer: {
    marginTop: 8,
  },
  waterInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(167, 139, 250, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  waterAlert: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  waterText: {
    color: '#a78bfa',
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '500',
  },
  waterAlertText: {
    color: '#ef4444',
  },
  noWater: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 12,
  },
});