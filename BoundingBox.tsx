// components/BoundingBox.tsx
import { View, Text, StyleSheet } from 'react-native';

export function BoundingBox({ box, previewWidth, previewHeight }: any) {
  const { left, top, width, height } = scaleBox(box, previewWidth, previewHeight);
  return (
    <View style={[styles.box, { left, top, width, height }]}>
      <Text style={styles.label}>{box.label} {(box.score * 100).toFixed(0)}%</Text>
    </View>
  );
}

export function scaleBox(box, previewWidth, previewHeight) {
  return {
    left:   box.xmin * previewWidth,
    top:    box.ymin * previewHeight,
    width:  (box.xmax - box.xmin) * previewWidth,
    height: (box.ymax - box.ymin) * previewHeight,
  };
}

const styles = StyleSheet.create({
  box: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#00FF88',
    borderRadius: 4,
  },
  label: {
    position: 'absolute',
    top: -22,
    left: 0,
    backgroundColor: '#00FF88',
    color: '#000',
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 3,
  },
});