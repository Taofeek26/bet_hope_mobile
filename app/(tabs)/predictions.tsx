import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { PredictionCard } from '@/components/predictions/PredictionCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Card } from '@/components/ui/Card';
import { predictionsApi } from '@/lib/api';
import { colors } from '@/constants/colors';

type FilterType = 'all' | 'high' | 'value';

export default function PredictionsScreen() {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<FilterType>('all');
  const [dateOffset, setDateOffset] = useState(0);

  // Calculate selected date
  const selectedDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + dateOffset);
    return date.toISOString().split('T')[0];
  }, [dateOffset]);

  const {
    data: predictions,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['predictions', selectedDate, filter],
    queryFn: () =>
      predictionsApi.getAll({
        date_from: selectedDate,
        date_to: selectedDate,
        min_confidence: filter === 'high' ? 0.7 : undefined,
      }),
  });

  // Filter predictions locally
  const filteredPredictions = useMemo(() => {
    if (!predictions) return [];
    if (filter === 'value') {
      return predictions.filter((p) => p.is_value_bet);
    }
    return predictions;
  }, [predictions, filter]);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const formatDateLabel = (offset: number) => {
    if (offset === 0) return 'Today';
    if (offset === 1) return 'Tomorrow';
    if (offset === -1) return 'Yesterday';
    const date = new Date();
    date.setDate(date.getDate() + offset);
    return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Predictions</Text>
        <Text style={styles.subtitle}>AI-powered match predictions</Text>
      </View>

      {/* Date Selector */}
      <View style={styles.dateSelector}>
        <TouchableOpacity
          onPress={() => setDateOffset(dateOffset - 1)}
          disabled={dateOffset <= -3}
          style={styles.dateArrow}
        >
          <Ionicons
            name="chevron-back"
            size={24}
            color={dateOffset <= -3 ? colors.textMuted : colors.text}
          />
        </TouchableOpacity>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.dateButtons}
        >
          {[-2, -1, 0, 1, 2, 3].map((offset) => (
            <TouchableOpacity
              key={offset}
              onPress={() => setDateOffset(offset)}
              style={[
                styles.dateButton,
                dateOffset === offset && styles.dateButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.dateButtonText,
                  dateOffset === offset && styles.dateButtonTextActive,
                ]}
              >
                {formatDateLabel(offset)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          onPress={() => setDateOffset(dateOffset + 1)}
          disabled={dateOffset >= 6}
          style={styles.dateArrow}
        >
          <Ionicons
            name="chevron-forward"
            size={24}
            color={dateOffset >= 6 ? colors.textMuted : colors.text}
          />
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filters}>
        {(['all', 'high', 'value'] as FilterType[]).map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.filterTab, filter === f && styles.filterTabActive]}
          >
            <Text
              style={[
                styles.filterTabText,
                filter === f && styles.filterTabTextActive,
              ]}
            >
              {f === 'all' ? 'All' : f === 'high' ? 'High Confidence' : 'Value Bets'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Predictions List */}
      {isLoading ? (
        <LoadingSpinner fullScreen />
      ) : (
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.brand}
            />
          }
        >
          <Text style={styles.resultCount}>
            {filteredPredictions.length} predictions for {formatDateLabel(dateOffset)}
          </Text>

          {filteredPredictions.length > 0 ? (
            filteredPredictions.map((prediction) => (
              <PredictionCard key={prediction.id} prediction={prediction} />
            ))
          ) : (
            <Card>
              <View style={styles.emptyState}>
                <Ionicons
                  name="analytics-outline"
                  size={48}
                  color={colors.textMuted}
                />
                <Text style={styles.emptyTitle}>No Predictions</Text>
                <Text style={styles.emptyText}>
                  No predictions available for this date
                </Text>
              </View>
            </Card>
          )}

          <View style={{ height: 20 }} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingBottom: 12,
  },
  dateArrow: {
    padding: 8,
  },
  dateButtons: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 8,
  },
  dateButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
  },
  dateButtonActive: {
    backgroundColor: colors.brand,
  },
  dateButtonText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  dateButtonTextActive: {
    color: colors.background,
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterTabActive: {
    backgroundColor: colors.brand + '20',
    borderColor: colors.brand,
  },
  filterTabText: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '500',
  },
  filterTabTextActive: {
    color: colors.brand,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  resultCount: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginTop: 16,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 4,
  },
});
