import React from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { PredictionCard } from '@/components/predictions/PredictionCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Card } from '@/components/ui/Card';
import { predictionsApi, matchesApi } from '@/lib/api';
import { colors } from '@/constants/colors';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = React.useState(false);

  // Get today's date
  const today = new Date().toISOString().split('T')[0];

  const {
    data: predictions,
    isLoading: predictionsLoading,
    refetch: refetchPredictions,
  } = useQuery({
    queryKey: ['predictions', today],
    queryFn: () => predictionsApi.getAll({ date_from: today, date_to: today }),
  });

  const {
    data: liveMatches,
    isLoading: matchesLoading,
    refetch: refetchMatches,
  } = useQuery({
    queryKey: ['matches', 'live'],
    queryFn: () => matchesApi.getLive(),
  });

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetchPredictions(), refetchMatches()]);
    setRefreshing(false);
  }, [refetchPredictions, refetchMatches]);

  const isLoading = predictionsLoading || matchesLoading;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Bet Hope</Text>
          <Text style={styles.subtitle}>AI-Powered Predictions</Text>
        </View>
        <View style={styles.headerIcon}>
          <Ionicons name="football" size={28} color={colors.brand} />
        </View>
      </View>

      {isLoading ? (
        <LoadingSpinner fullScreen message="Loading predictions..." />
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
          {/* Live Matches Section */}
          {liveMatches && liveMatches.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={styles.liveIndicator} />
                <Text style={styles.sectionTitle}>Live Now</Text>
                <Text style={styles.sectionCount}>{liveMatches.length}</Text>
              </View>
              <Card variant="compact">
                <Text style={styles.liveText}>
                  {liveMatches.length} matches in progress
                </Text>
              </Card>
            </View>
          )}

          {/* Today's Predictions Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="trending-up" size={18} color={colors.brand} />
              <Text style={styles.sectionTitle}>Today's Predictions</Text>
              <Text style={styles.sectionCount}>{predictions?.length || 0}</Text>
            </View>

            {predictions && predictions.length > 0 ? (
              predictions.slice(0, 5).map((prediction) => (
                <PredictionCard key={prediction.id} prediction={prediction} />
              ))
            ) : (
              <Card>
                <View style={styles.emptyState}>
                  <Ionicons
                    name="calendar-outline"
                    size={48}
                    color={colors.textMuted}
                  />
                  <Text style={styles.emptyTitle}>No Predictions Today</Text>
                  <Text style={styles.emptyText}>
                    Check back later for new predictions
                  </Text>
                </View>
              </Card>
            )}
          </View>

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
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
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.brand + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  sectionCount: {
    fontSize: 14,
    color: colors.textMuted,
    backgroundColor: colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  liveIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.error,
  },
  liveText: {
    color: colors.textSecondary,
    fontSize: 14,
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
