import React, { useMemo } from 'react';
import { View, FlatList, StyleSheet, Text, SafeAreaView, RefreshControl } from 'react-native';
import { fetchFullDashboardData } from '../api/sheetApi';
import usePolling from '../hooks/usePolling';
import DashboardTile from '../components/DashboardTile';
import Loader from '../components/Loader';
import ErrorView from '../components/ErrorView';
import { COLORS } from '../utils/constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const DashboardScreen = ({ navigation }) => {
  const { data, loading, error, lastUpdated, refetch } = usePolling(fetchFullDashboardData);

  const handleTilePress = (item) => {
    if (item.tabName === 'Teams') {
      navigation.navigate('TeamsPlaceholder');
    } else {
      navigation.navigate('PlayerDetail', {
        sheetName: item.tabName,
        metadata: item,
      });
    }
  };

  const renderItem = ({ item }) => (
    <DashboardTile item={item} onPress={handleTilePress} />
  );

  if (loading && !data.length) return <Loader message="Loading Auction Dashboard..." />;
  if (error && !data.length) return <ErrorView error={error} onRetry={refetch} />;

  const insets = useSafeAreaInsets();
  
  return (
    <View style={[styles.container]}>
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <Text style={styles.title}>Auction 2025</Text>
        <Text style={styles.subtitle}>Real-time Data Sync</Text>
      </View>
      
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.tabName}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={false} onRefresh={refetch} tintColor={COLORS.primary} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No sheets found in spreadsheet.</Text>
          </View>
        }
      />
      
      <View style={styles.footer}>
        <View style={styles.liveIndicator}>
          <View style={styles.dot} />
          <Text style={styles.liveText}>Live Updates Active</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 30,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  listContent: {
    padding: 8,
    paddingBottom: 80,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.sold,
    marginRight: 8,
  },
  liveText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
  },
  emptyContainer: {
    flex: 1,
    marginTop: 100,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
});

export default DashboardScreen;
