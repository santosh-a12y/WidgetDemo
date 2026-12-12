import React, { useState, useMemo } from 'react';
import { View, FlatList, StyleSheet, Text, SafeAreaView, RefreshControl } from 'react-native';
import { fetchParsedSheetData } from '../api/sheetApi';
import usePolling from '../hooks/usePolling';
import PlayerCard from '../components/PlayerCard';
import Loader from '../components/Loader';
import ErrorView from '../components/ErrorView';
import SearchBar from '../components/SearchBar';
import RefreshIndicator from '../components/RefreshIndicator';
import { COLORS } from '../utils/constants';
import { numberOfPlayerInEachTeam } from '../utils/sheetParser';

const PlayerDetailScreen = ({ route }) => {
  const { sheetName } = route.params;
  const isActionPlayers = sheetName === 'AuctionPlayers';
  const [searchQuery, setSearchQuery] = useState('');

  const { data, loading, error, lastUpdated, refetch } = usePolling(fetchParsedSheetData, sheetName);

  const filteredData = useMemo(() => {
    if (!data) return [];
    return data.filter(player => 
      player.playerName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.role?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.soldTo?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [data, searchQuery]);

  const stats = useMemo(() => {
    if (!data) return { total: 0, sold: 0 };
    const sold = data.filter(p => p.soldStatus === true || p.soldStatus === "true").length;
    // return { total: data.length, sold };
    return { total: isActionPlayers ? data.length : Number(numberOfPlayerInEachTeam), sold };
  }, [data]);

  if (loading && !data.length) return <Loader message={`Fetching ${sheetName} Players...`} />;
  if (error && !data.length) return <ErrorView error={error} onRetry={refetch} />;

  return (
    <SafeAreaView style={styles.container}>
      <RefreshIndicator lastUpdated={lastUpdated} />
      
      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{stats.total}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: COLORS.sold }]}>{stats.sold}</Text>
          <Text style={styles.statLabel}>Sold</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: COLORS.unsold }]}>{stats.total - stats.sold}</Text>
          <Text style={styles.statLabel}>Unsold</Text>
        </View>
      </View>

      <SearchBar 
        value={searchQuery} 
        onChangeText={setSearchQuery} 
        placeholder="Search by name, role or team..." 
      />

      <FlatList
        data={filteredData}
        renderItem={({ item }) => <PlayerCard player={item} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={false} onRefresh={refetch} tintColor={COLORS.primary} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No players found.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  statsBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  listContent: {
    padding: 16,
  },
  emptyContainer: {
    marginTop: 50,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
});

export default PlayerDetailScreen;
