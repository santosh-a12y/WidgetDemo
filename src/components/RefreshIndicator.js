import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../utils/constants';
import { formatTime } from '../utils/formatters';

const RefreshIndicator = ({ lastUpdated }) => (
  <View style={styles.container}>
    <View style={styles.dot} />
    <Text style={styles.text}>Live Polling (Every 3s) • Updated: {formatTime(lastUpdated)}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    backgroundColor: '#fffde7',
    borderBottomWidth: 1,
    borderBottomColor: '#fff59d',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.sold,
    marginRight: 8,
  },
  text: {
    fontSize: 12,
    color: '#bcaa00',
    fontWeight: '600',
  },
});

export default RefreshIndicator;
