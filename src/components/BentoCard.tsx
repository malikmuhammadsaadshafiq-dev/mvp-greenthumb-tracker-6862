import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

interface BentoCardProps {
  children: React.ReactNode;
  style?: any;
  onPress?: () => void;
  size?: 'small' | 'medium' | 'large' | 'tall' | 'wide';
}

export default function BentoCard({ children, style, onPress, size = 'medium' }: BentoCardProps) {
  const CardWrapper = onPress ? TouchableOpacity : View;
  
  return (
    <Animated.View entering={FadeIn.duration(400)} style={{ flex: size === 'small' ? 1 : size === 'wide' ? 2 : 1 }}>
      <CardWrapper 
        onPress={onPress}
        style={[
          styles.card,
          size === 'large' && styles.large,
          size === 'tall' && styles.tall,
          size === 'wide' && styles.wide,
          style
        ]}
        activeOpacity={0.8}
      >
        <View style={styles.content}>
          {children}
        </View>
      </CardWrapper>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#141414',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
    minHeight: 120,
    margin: 6,
  },
  content: {
    padding: 16,
    flex: 1,
  },
  large: {
    minHeight: 240,
  },
  tall: {
    minHeight: 240,
  },
  wide: {
    minHeight: 120,
  },
});