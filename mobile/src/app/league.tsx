import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { LEAGUE_PARTICIPANTS, Participant } from '@/data/league-data';
import { useTheme } from '@/hooks/use-theme';

const MEDAL_COLORS: Record<number, string> = {
  1: '#FFD700',
  2: '#C0C0C0',
  3: '#CD7F32',
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function getMedalColor(rank: number): string | null {
  return MEDAL_COLORS[rank] ?? null;
}

function ParticipantRow({ participant, rank }: { participant: Participant; rank: number }) {
  const theme = useTheme();
  const medalColor = getMedalColor(rank);

  return (
    <ThemedView
      type="backgroundElement"
      style={[styles.row, rank % 2 === 0 && { backgroundColor: theme.backgroundSelected }]}>
      {/* Rank badge */}
      <View
        style={[
          styles.rankBadge,
          { backgroundColor: medalColor ?? theme.backgroundSelected },
        ]}>
        <ThemedText
          type="smallBold"
          style={medalColor ? styles.medalRankText : undefined}>
          {rank}
        </ThemedText>
      </View>

      {/* Username */}
      <ThemedText type="small" style={styles.username} numberOfLines={1}>
        {participant.username}
      </ThemedText>

      {/* Time */}
      <ThemedText type="small" themeColor="textSecondary" style={styles.cell}>
        {formatTime(participant.timeSeconds)}
      </ThemedText>

      {/* Questions solved */}
      <ThemedText type="small" themeColor="textSecondary" style={styles.cell}>
        {participant.questionsSolved}/{participant.totalQuestions}
      </ThemedText>

      {/* Points */}
      <ThemedText type="smallBold" style={styles.pointsCell}>
        {participant.points}
      </ThemedText>
    </ThemedView>
  );
}

export default function LeagueScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>

          {/* Header */}
          <ThemedView style={styles.header}>
            <ThemedText type="subtitle">Math League</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Season 1 · Group A
            </ThemedText>
          </ThemedView>

          {/* Table */}
          <ThemedView type="backgroundElement" style={styles.table}>
            {/* Column headers */}
            <ThemedView type="backgroundSelected" style={styles.columnHeaders}>
              <ThemedText type="smallBold" style={styles.rankHeader}>#</ThemedText>
              <ThemedText type="smallBold" style={styles.usernameHeader}>Player</ThemedText>
              <ThemedText type="smallBold" style={styles.cell}>Time</ThemedText>
              <ThemedText type="smallBold" style={styles.cell}>Solved</ThemedText>
              <ThemedText type="smallBold" style={styles.pointsCell}>Pts</ThemedText>
            </ThemedView>

            {/* Participant rows */}
            {LEAGUE_PARTICIPANTS.map((participant, index) => (
              <ParticipantRow
                key={participant.id}
                participant={participant}
                rank={index + 1}
              />
            ))}
          </ThemedView>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.four,
    gap: Spacing.three,
  },
  header: {
    paddingTop: Spacing.four,
    gap: Spacing.one,
  },
  table: {
    borderRadius: Spacing.three,
    overflow: 'hidden',
  },
  columnHeaders: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    gap: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
    gap: Spacing.two,
  },
  rankBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  medalRankText: {
    color: '#1a1a1a',
  },
  rankHeader: {
    width: 28,
    textAlign: 'center',
    flexShrink: 0,
  },
  username: {
    flex: 1,
    minWidth: 0,
  },
  usernameHeader: {
    flex: 1,
    minWidth: 0,
  },
  cell: {
    width: 52,
    textAlign: 'center',
    flexShrink: 0,
  },
  pointsCell: {
    width: 40,
    textAlign: 'right',
    flexShrink: 0,
  },
});
