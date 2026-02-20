import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Card } from '@/components/ui/Card';
import { leaguesApi } from '@/lib/api';
import { League } from '@/types';
import { colors } from '@/constants/colors';

export default function LeaguesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  const {
    data: leagues,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['leagues'],
    queryFn: () => leaguesApi.getAll(),
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const handleLeaguePress = (league: League) => {
    router.push(`/league/${league.code}`);
  };

  // Group leagues by tier
  const groupedLeagues = React.useMemo(() => {
    if (!leagues) return {};
    return leagues.reduce((acc, league) => {
      const tier = league.tier || 1;
      if (!acc[tier]) acc[tier] = [];
      acc[tier].push(league);
      return acc;
    }, {} as Record<number, League[]>);
  }, [leagues]);

  const tierNames: Record<number, string> = {
    1: 'Top 5 Leagues',
    2: 'Major Leagues',
    3: 'Secondary Leagues',
    4: 'Other Leagues',
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Leagues</Text>
        <Text style={styles.subtitle}>Browse competitions</Text>
      </View>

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
          {Object.entries(groupedLeagues)
            .sort(([a], [b]) => Number(a) - Number(b))
            .map(([tier, tierLeagues]) => (
              <View key={tier} style={styles.section}>
                <Text style={styles.sectionTitle}>
                  {tierNames[Number(tier)] || `Tier ${tier}`}
                </Text>
                {tierLeagues.map((league) => (
                  <LeagueItem
                    key={league.code}
                    league={league}
                    onPress={() => handleLeaguePress(league)}
                  />
                ))}
              </View>
            ))}

          {(!leagues || leagues.length === 0) && (
            <Card>
              <View style={styles.emptyState}>
                <Ionicons
                  name="trophy-outline"
                  size={48}
                  color={colors.textMuted}
                />
                <Text style={styles.emptyTitle}>No Leagues</Text>
                <Text style={styles.emptyText}>
                  Leagues will appear here once loaded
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

function LeagueItem({
  league,
  onPress,
}: {
  league: League;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={styles.leagueCard}>
        <View style={styles.leagueContent}>
          {league.logo ? (
            <Image source={{ uri: league.logo }} style={styles.leagueLogo} />
          ) : (
            <View style={styles.leagueLogoPlaceholder}>
              <Ionicons name="trophy" size={20} color={colors.brand} />
            </View>
          )}
          <View style={styles.leagueInfo}>
            <Text style={styles.leagueName}>{league.name}</Text>
            <Text style={styles.leagueCountry}>{league.country}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </View>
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
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 12,
  },
  leagueCard: {
    marginBottom: 8,
  },
  leagueContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leagueLogo: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  leagueLogoPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.brand + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leagueInfo: {
    flex: 1,
    marginLeft: 12,
  },
  leagueName: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.text,
  },
  leagueCountry: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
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
