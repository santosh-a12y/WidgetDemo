import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../utils/constants';
import { formatCurrency, formatIndianCurrency } from '../utils/formatters';

const PlayerCard = ({ player }) => {
  const isSold = player.soldStatus === true || player.soldStatus === "true";

  return (
    <View style={[styles.container, isSold && styles.soldContainer]}>
      <View style={styles.header}>
        <View style={styles.idBadge}>
          <Text style={styles.idText}>#{player.id}</Text>
        </View>
        <Text style={styles.name}>{player.playerName}</Text>
        <View style={[styles.statusBadge, isSold ? styles.soldBadge : styles.unsoldBadge]}>
          <Text style={styles.statusText}>{isSold ? 'SOLD' : 'UNSOLD'}</Text>
        </View>
      </View>

      <View style={styles.detailsGrid}>
        <View style={styles.detailItem}>
          <Text style={styles.label}>Role</Text>
          <Text style={styles.value}>{player.role || "-"}</Text>
        </View>
        {/* <View style={styles.detailItem}>
          <Text style={styles.label}>Category</Text>
          <Text style={styles.value}>{player.category}</Text>
        </View> */}
      </View>

      <View style={styles.priceContainer}>
        <View style={styles.priceItem}>
          <Text style={styles.label}>Base Price</Text>
          <Text style={styles.basePrice}>{formatIndianCurrency(player.basePrice)}</Text>
        </View>
        {isSold && (
          <View style={styles.priceItem}>
            <Text style={styles.label}>Sold Price</Text>
            <Text style={styles.soldPrice}>{formatIndianCurrency(player.soldPrice)}</Text>
          </View>
        )}
      </View>

      {isSold && (
        <View style={styles.soldToContainer}>
          <Text style={styles.soldToLabel}>Purchased by:</Text>
          <View style={styles.teamBadge}>
            <Text style={styles.teamName}>{player.soldTo}</Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderLeftWidth: 5,
    borderLeftColor: COLORS.unsold,
  },
  soldContainer: {
    borderLeftColor: COLORS.sold,
    backgroundColor: '#f1f8e9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  idBadge: {
    backgroundColor: '#eee',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  idText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
  },
  name: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  soldBadge: {
    backgroundColor: COLORS.sold,
  },
  unsoldBadge: {
    backgroundColor: COLORS.unsold,
  },
  statusText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  detailsGrid: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  detailItem: {
    flex: 1,
  },
  priceContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
    marginBottom: 12,
  },
  priceItem: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  basePrice: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  soldPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.sold,
  },
  soldToContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    padding: 8,
    borderRadius: 8,
  },
  soldToLabel: {
    color: COLORS.white,
    fontSize: 12,
    marginRight: 8,
  },
  teamBadge: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
  },
  teamName: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default React.memo(PlayerCard);
