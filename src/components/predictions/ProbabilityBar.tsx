import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

interface ProbabilityBarProps {
  label: string;
  value: number;
  color?: string;
  isActual?: boolean;
}

export function ProbabilityBar({
  label,
  value,
  color,
  isActual = false,
}: ProbabilityBarProps) {
  const percentage = Math.round(value * 100);
  const barColor = isActual
    ? colors.success
    : color || (label === 'Home' ? colors.home : label === 'Draw' ? colors.draw : colors.away);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.label, isActual && styles.actualLabel]}>
          {label} {isActual && '✓'}
        </Text>
        <Text style={[styles.value, isActual && styles.actualValue]}>
          {percentage}%
        </Text>
      </View>
      <View style={styles.barBackground}>
        <View
          style={[
            styles.barFill,
            { width: `${percentage}%`, backgroundColor: barColor },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  label: {
    fontSize: 11,
    color: colors.textMuted,
  },
  actualLabel: {
    color: colors.success,
    fontWeight: '500',
  },
  value: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  actualValue: {
    color: colors.success,
  },
  barBackground: {
    height: 4,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
  },
});
