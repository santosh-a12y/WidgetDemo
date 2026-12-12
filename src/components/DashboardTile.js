import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { COLORS } from '../utils/constants';
import { formatTime } from '../utils/formatters';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width / 2 - 24;

const DashboardTile = ({ item, onPress }) => {
  const isTeams = item.tabName === 'Teams';

  return (
    <TouchableOpacity 
      style={[styles.container, isTeams && styles.teamsContainer]} 
      onPress={() => onPress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <Text style={[styles.tabName, { color: isTeams ? COLORS.white : COLORS.primary }]}>{item.tabName}</Text>
      </View>
      
      {!isTeams ? (
        <View style={styles.statsContainer}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Total:</Text>
            <Text style={styles.statValue}>{item.totalPlayers}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: COLORS.sold }]}>Sold:</Text>
            <Text style={styles.statValue}>{item.soldCount}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: COLORS.unsold }]}>Unsold:</Text>
            <Text style={styles.statValue}>{item.unsoldCount}</Text>
          </View>
        </View>
      ) : (
        <View style={styles.teamsPlaceholder}>
          <Text style={styles.teamsText}>View Team Stats</Text>
        </View>
      )}

      {isTeams && (
        <View style={styles.footer}>
          <Text style={styles.timeText}>Updated: {formatTime(item.lastUpdated)}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 16,
    margin: 8,
    elevation: 4,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  teamsContainer: {
    backgroundColor: COLORS.primary,
  },
  header: {
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 8,
  },
  tabName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  statsContainer: {
    marginBottom: 8,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  footer: {
    marginTop: 8,
  },
  timeText: {
    fontSize: 10,
    color: '#999',
    textAlign: 'right',
  },
  teamsPlaceholder: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  teamsText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
});

export default React.memo(DashboardTile);
