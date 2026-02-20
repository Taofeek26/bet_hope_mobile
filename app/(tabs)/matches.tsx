import React, { useState } from 'react';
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
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { matchesApi } from '@/lib/api';
import { Match } from '@/types';
import { colors } from '@/constants/colors';

type TabType = 'live' | 'today' | 'upcoming';

export default function MatchesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('today');

  const {
    data: liveMatches,
    isLoading: liveLoading,
    refetch: refetchLive,
  } = useQuery({
    queryKey: ['matches', 'live'],
    queryFn: () => matchesApi.getLive(),
    enabled: activeTab === 'live',
  });

  const {
    data: todayMatches,
    isLoading: todayLoading,
    refetch: refetchToday,
  } = useQuery({
    queryKey: ['matches', 'today'],
    queryFn: () => matchesApi.getToday(),
    enabled: activeTab === 'today',
  });

  const {
    data: upcomingMatches,
    isLoading: upcomingLoading,
    refetch: refetchUpcoming,
  } = useQuery({
    queryKey: ['matches', 'upcoming'],
    queryFn: () => matchesApi.getUpcoming(),
    enabled: activeTab === 'upcoming',
  });

  const isLoading =
    (activeTab === 'live' && liveLoading) ||
    (activeTab === 'today' && todayLoading) ||
    (activeTab === 'upcoming' && upcomingLoading);

  const matches =
    activeTab === 'live'
      ? liveMatches
      : activeTab === 'today'
      ? todayMatches
      : upcomingMatches;

  const onRefresh = async () => {
    setRefreshing(true);
    if (activeTab === 'live') await refetchLive();
    else if (activeTab === 'today') await refetchToday();
    else await refetchUpcoming();
    setRefreshing(false);
  };

  const handleMatchPress = (match: Match) => {
    router.push(`/match/${match.id}`);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Matches</Text>
        <Text style={styles.subtitle}>Live scores and fixtures</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {(['live', 'today', 'upcoming'] as TabType[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
          >
            {tab === 'live' && (
              <View
                style={[
                  styles.liveIndicator,
                  activeTab === tab && styles.liveIndicatorActive,
                ]}
              />
            )}
            <Text
              style={[styles.tabText, activeTab === tab && styles.tabTextActive]}
            >
              {tab === 'live' ? 'Live' : tab === 'today' ? 'Today' : 'Upcoming'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Matches List */}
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
          {matches && matches.length > 0 ? (
            matches.map((match) => (
              <MatchItem
                key={match.id}
                match={match}
                onPress={() => handleMatchPress(match)}
              />
            ))
          ) : (
            <Card>
              <View style={styles.emptyState}>
                <Ionicons
                  name="football-outline"
                  size={48}
                  color={colors.textMuted}
                />
                <Text style={styles.emptyTitle}>No Matches</Text>
                <Text style={styles.emptyText}>
                  {activeTab === 'live'
                    ? 'No live matches right now'
                    : 'No matches scheduled'}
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

function MatchItem({ match, onPress }: { match: Match; onPress: () => void }) {
  const isLive = match.status === 'live';
  const isFinished = match.status === 'finished';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={styles.matchCard}>
        <View style={styles.matchHeader}>
          <Text style={styles.league}>{match.league}</Text>
          {isLive && <Badge text="LIVE" variant="error" size="small" />}
          {isFinished && <Badge text="FT" variant="default" size="small" />}
        </View>

        <View style={styles.matchTeams}>
          <View style={styles.team}>
            <Text style={styles.teamName} numberOfLines={1}>
              {match.home_team}
            </Text>
          </View>

          <View style={styles.scoreContainer}>
            {isLive || isFinished ? (
              <Text style={styles.score}>
                {match.home_score} - {match.away_score}
              </Text>
            ) : (
              <Text style={styles.time}>{match.kickoff_time}</Text>
            )}
          </View>

          <View style={[styles.team, styles.awayTeam]}>
            <Text style={styles.teamName} numberOfLines={1}>
              {match.away_team}
            </Text>
          </View>
        </View>

        <Text style={styles.matchDate}>{match.match_date}</Text>
      </Card>
    </TouchableOpacity>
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
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 12,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.surface,
    gap: 6,
  },
  tabActive: {
    backgroundColor: colors.brand,
  },
  tabText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  tabTextActive: {
    color: colors.background,
  },
  liveIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.textMuted,
  },
  liveIndicatorActive: {
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  matchCard: {
    marginBottom: 12,
  },
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  league: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  matchTeams: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  team: {
    flex: 1,
  },
  awayTeam: {
    alignItems: 'flex-end',
  },
  teamName: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '500',
  },
  scoreContainer: {
    paddingHorizontal: 16,
  },
  score: {
    fontSize: 20,
    color: colors.text,
    fontWeight: 'bold',
  },
  time: {
    fontSize: 16,
    color: colors.brand,
    fontWeight: '600',
  },
  matchDate: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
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
