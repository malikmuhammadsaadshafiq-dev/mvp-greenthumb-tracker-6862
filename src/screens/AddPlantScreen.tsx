import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, Alert, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { Plant } from '../types';
import { Storage } from '../utils/storage';
import { Colors } from '../constants/theme';
import { NeonButton } from '../components/NeonButton';

export const AddPlantScreen: React.FC = () => {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [potSize, setPotSize] = useState('');
  const [humidity, setHumidity] = useState('');
  const [waterFreq, setWaterFreq] = useState('');
  const [fertFreq, setFertFreq] = useState('');
  const [lightLevel, setLightLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      const fileName = result.assets[0].uri.split('/').pop();
      const newPath = FileSystem.documentDirectory + fileName;
      await FileSystem.copyAsync({
        from: result.assets[0].uri,
        to: newPath
      });
      setImageUri(newPath);
    }
  };

  const validate = () => {
    if (!name || !species || !potSize || !humidity || !waterFreq || !fertFreq) {
      Alert.alert('Error', 'Please fill all fields');
      return false;
    }
    return true;
  };

  const handleSave = async () => {
    if (!validate()) return;
    
    setLoading(true);
    try {
      const plants = await Storage.getPlants();
      const newPlant: Plant = {
        id: Date.now().toString(),
        name,
        species,
        potSize: parseInt(potSize),
        humidity: parseInt(humidity),
        careRequirements: {
          waterFrequency: parseInt(waterFreq),
          fertilizerFrequency: parseInt(fertFreq),
          lightLevel
        },
        imageUri: imageUri || undefined,
        createdAt: Date.now()
      };
      
      await Storage.savePlants([...plants, newPlant]);
      Alert.alert('Success', 'Plant added to your collection');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save plant');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Add New Plant</Text>
      </View>

      <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imagePlaceholderText}>📷 Tap to add photo</Text>
          </View>
        )}
      </TouchableOpacity>

      <View style={styles.form}>
        <Text style={styles.label}>Plant Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="e.g., Monty"
          placeholderTextColor={Colors.textMuted}
        />

        <Text style={styles.label}>Species</Text>
        <TextInput
          style={styles.input}
          value={species}
          onChangeText={setSpecies}
          placeholder="e.g., Monstera Deliciosa"
          placeholderTextColor={Colors.textMuted}
        />

        <Text style={styles.label}>Pot Size (inches)</Text>
        <TextInput
          style={styles.input}
          value={potSize}
          onChangeText={setPotSize}
          keyboardType="numeric"
          placeholder="e.g., 8"
          placeholderTextColor={Colors.textMuted}
        />

        <Text style={styles.label}>Humidity (%)</Text>
        <TextInput
          style={styles.input}
          value={humidity}
          onChangeText={setHumidity}
          keyboardType="numeric"
          placeholder="e.g., 60"
          placeholderTextColor={Colors.textMuted}
        />

        <Text style={styles.label}>Water Frequency (days)</Text>
        <TextInput
          style={styles.input}
          value={waterFreq}
          onChangeText={setWaterFreq}
          keyboardType="numeric"
          placeholder="e.g., 7"
          placeholderTextColor={Colors.textMuted}
        />

        <Text style={styles.label}>Fertilizer Frequency (days)</Text>
        <TextInput
          style={styles.input}
          value={fertFreq}
          onChangeText={setFertFreq}
          keyboardType="numeric"
          placeholder="e.g., 30"
          placeholderTextColor={Colors.textMuted}
        />

        <Text style={styles.label}>Light Level</Text>
        <View style={styles.lightButtons}>
          {(['low', 'medium', 'high'] as const).map((level) => (
            <TouchableOpacity
              key={level}
              onPress={() => setLightLevel(level)}
              style={[
                styles.lightButton,
                lightLevel === level && styles.lightButtonActive
              ]}
            >
              <Text style={[
                styles.lightButtonText,
                lightLevel === level && styles.lightButtonTextActive
              ]}>
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <NeonButton 
          title={loading ? "Saving..." : "Save Plant"} 
          onPress={handleSave} 
          disabled={loading}
          style={styles.saveButton}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16
  },
  header: {
    marginTop: 60,
    marginBottom: 24
  },
  title: {
    color: Colors.accent,
    fontSize: 28,
    fontWeight: 'bold'
  },
  imagePicker: {
    alignSelf: 'center',
    marginBottom: 24
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.border
  },
  imagePlaceholder: {
    width: 200,
    height: 200,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.card
  },
  imagePlaceholderText: {
    color: Colors.textMuted,
    fontSize: 16
  },
  form: {
    gap: 12
  },
  label: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    marginTop: 8
  },
  input: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    color: Colors.text,
    fontSize: 16
  },
  lightButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16
  },
  lightButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center'
  },
  lightButtonActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent
  },
  lightButtonText: {
    color: Colors.textMuted
  },
  lightButtonTextActive: {
    color: '#000',
    fontWeight: 'bold'
  },
  saveButton: {
    marginTop: 24,
    marginBottom: 40
  }
});