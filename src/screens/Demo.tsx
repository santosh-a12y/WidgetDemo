import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Canvas, Circle, Group } from "@shopify/react-native-skia";

export default function Demo() {
    const SCREEN_WIDTH = Dimensions.get('screen').width - 16;
  const width = SCREEN_WIDTH; // 16 padding on each side
  const height = SCREEN_WIDTH;
  const r = width * 0.33;
  return (
    <View
        style={{
            marginTop: 8,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'red'
        }}
    >
        {/* <Text>{r}</Text> */}
        <Canvas style={{ width, height}}>
            <Group blendMode="multiply">
                <Circle cx={r} cy={r} r={r} color="cyan" />
                <Circle cx={width - r} cy={r} r={r} color="magenta" />
                <Circle cx={width / 2} cy={width - r} r={r} color="yellow" />
            </Group>
        </Canvas>
        <Canvas style={{ width, height }}>
            <Group blendMode="multiply">
                <Circle cx={width / 2} cy={width - r} r={r} color="magenta" />
                <Circle cx={width / 2} cy={width - r} r={r} color="yellow" />
            </Group>
        </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({})