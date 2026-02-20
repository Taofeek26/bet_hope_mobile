import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { ProbabilityBar } from './ProbabilityBar';
import { Badge } from '@/components/ui/Badge';
import { Prediction } from '@/types';
import { colors } from '@/constants/colors';

interface PredictionCardProps {
  prediction: Prediction;
}

export function PredictionCard({ prediction }: PredictionCardProps) {
  const router = useRouter();
  const match = prediction.match;
  const confidence = parseFloat(prediction.confidence_score) || 0;
  const probs = prediction.probabilities || { home: 0.33, draw: 0.33, away: 0.34 };
  const isFinished = match.status === 'finished';
  const verification = prediction.result_verification;
  const isCorrect = verification?.is_correct;

  const handlePress = () => {
    router.push(`/match/${match.id}`);
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        isFinished && styles.finishedContainer,
        isFinished && verification && (isCorrect ? styles.correctBorder : styles.incorrectBorder),
      ]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.leagueInfo}>
          <Text style={styles.league}>{match.league}</Text>
          <Text style={styles.time}>
            {match.match_date} • {match.kickoff_time}
          </Text>
        </View>
        <Badge
          text={`${Math.round(confidence * 100)}%`}
          variant={confidence >= 0.7 ? 'success' : 'default'}
        />
      </View>

      {/* Teams */}
      <View style={styles.teams}>
        <TeamRow name={match.home_team} logo={match.home_team_logo} />
        <Text style={styles.vs}>vs</Text>
        <TeamRow name={match.away_team} logo={match.away_team_logo} />
      </View>

      {/* Score for finished matches */}
      {isFinished && verification?.actual_score && (
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreLabel}>Final Score:</Text>
          <Text style={styles.score}>{verification.actual_score}</Text>
        </View>
      )}

      {/* Probabilities */}
      <View style={styles.probabilities}>
        <ProbabilityBar
          label="Home"
          value={probs.home}
          isActual={verification?.actual_result === 'HOME'}
        />
        <ProbabilityBar
          label="Draw"
          value={probs.draw}
          isActual={verification?.actual_result === 'DRAW'}
        />
        <ProbabilityBar
          label="Away"
          value={probs.away}
          isActual={verification?.actual_result === 'AWAY'}
        />
      </View>

      {/* Prediction & Value Bet */}
      <View style={styles.footer}>
        <View style={styles.predictionInfo}>
          <Text style={styles.predictionLabel}>Prediction:</Text>
          <Text style={styles.predictionValue}>{prediction.recommended_outcome}</Text>
        </View>
        <View style={styles.badges}>
          {prediction.is_value_bet && (
            <Badge text="Value Bet" variant="warning" size="small" />
          )}
          {isFinished && verification && (
            <Badge
              text={isCorrect ? 'Correct' : 'Incorrect'}
              variant={isCorrect ? 'success' : 'error'}
              size="small"
            />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

function TeamRow({ name, logo }: { name: string; logo?: string }) {
  return (
    <View style={styles.teamRow}>
      {logo ? (
        <Image source={{ uri: logo }} style={styles.teamLogo} />
      ) : (
        <View style={styles.teamLogoPlaceholder}>
          <Text style={styles.teamInitial}>{name?.charAt(0)}</Text>
        </View>
      )}
      <Text style={styles.teamName} numberOfLines={1}>
        {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  finishedContainer: {
    borderLeftWidth: 3,
  },
  correctBorder: {
    borderLeftColor: colors.success,
  },
  incorrectBorder: {
    borderLeftColor: colors.error,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  leagueInfo: {
    flex: 1,
  },
  league: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  time: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  teams: {
    marginBottom: 16,
  },
  teamRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  teamLogo: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 10,
  },
  teamLogoPlaceholder: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.brand + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  teamInitial: {
    color: colors.brand,
    fontSize: 12,
    fontWeight: 'bold',
  },
  teamName: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '500',
    flex: 1,
  },
  vs: {
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
    marginVertical: 2,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    marginBottom: 12,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
  },
  scoreLabel: {
    fontSize: 12,
    color: colors.textMuted,
    marginRight: 8,
  },
  score: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '700',
  },
  probabilities: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.borderDim,
  },
  predictionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  predictionLabel: {
    fontSize: 13,
    color: colors.textMuted,
    marginRight: 6,
  },
  predictionValue: {
    fontSize: 13,
    color: colors.brand,
    fontWeight: '600',
  },
  badges: {
    flexDirection: 'row',
    gap: 6,
  },
});
