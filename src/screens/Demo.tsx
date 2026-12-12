import { Dimensions, StyleSheet, View, PanResponder, Platform } from 'react-native'
import React, { useState, useRef, useEffect } from 'react'
import { Canvas, Circle, Fill, Group, listFontFamilies, matchFont, RoundedRect, Text, useFont, useFonts } from "@shopify/react-native-skia";
import { useSharedValue } from 'react-native-reanimated';

export default function Demo() {
  const SCREEN_WIDTH = Dimensions.get('screen').width - 16;
  const width = SCREEN_WIDTH; // 16 padding on each side
  const height = SCREEN_WIDTH;
  const r = width * 0.33;

  // State to hold the position of the text
  const [textPos, setTextPos] = useState({ x: width / 2 - 80, y: height / 2 });
  const textPosRef = useRef({ x: width / 2 - 80, y: height / 2, startX: width / 2 - 80, startY: height / 2 });

  // PanResponder to handle dragging the text
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt, gestureState) => {
        // Record the starting position when the drag begins
        textPosRef.current.startX = textPosRef.current.x;
        textPosRef.current.startY = textPosRef.current.y;
      },
      onPanResponderMove: (evt, gestureState) => {
        // Calculate new position based on drag distance
        const newX = textPosRef.current.startX + gestureState.dx;
        const newY = textPosRef.current.startY + gestureState.dy;
        textPosRef.current.x = newX;
        textPosRef.current.y = newY;
        setTextPos({ x: newX, y: newY });
      },
      onPanResponderRelease: () => {
        // Drag ended
      },
    })
  ).current;

  const circleLocationX = useSharedValue(200);
  const circleLocationY = useSharedValue(200);
  const handleMoveEvent = (event: GestureResponderEvent) => {
    'worklet';
    console.log("HELLO", event?.nativeEvent);
    const {locationX, locationY} = event?.nativeEvent;
    circleLocationX.value = locationX;
    circleLocationY.value = locationY;
  }

  const fontSize = 32;
  const fontFamily = Platform.select({ ios: "Helvetica", default: "serif" });
  // const fontMgr = useFonts({
  //   Roboto: [
  //     // require("./Roboto-Medium.ttf"),
  //     // require("./Roboto-Regular.ttf"),
  //     require("../../assets/fonts/Roboto-Regular.ttf")
  //     // require("./Roboto-Bold.ttf"),
  //   ]
  // });
  // if (!fontMgr) {
  //   return null;
  // }
  // const fontStyle = {
  //   fontFamily: "Roboto",
  //   fontWeight: "bold",
  //   fontSize: 16
  // } as const;
  // const font = matchFont(fontStyle, fontMgr);

  const font = matchFont({fontFamily, fontSize});
  // const font = useFont(require("../../assets/fonts/Roboto-Regular.ttf"), fontSize);
  // const font = useFont(require("../../assets/fonts/Roboto-Regular.ttf"), fontSize);



  // // Load a font to use with Skia Text
  // const font = useFont(require('../../assets/fonts/Roboto-Regular.ttf'), 24, (err) => {
  //   console.error("Font loading error:", err);
  // });

  useEffect(() => {
    console.log("DEBUGGING FONT", font, listFontFamilies());
  }, [font]);

  return (
    <Canvas
      style={{
        flex: 1,
        width: '100%',
        height: 'auto',
      }}
      onTouchStart={e => {
        handleMoveEvent(e)
      }}
      onTouchMove={handleMoveEvent}
      onTouchEnd={e => {
        
        handleMoveEvent(e)
      }}
    >
      <Fill color="red" />
      {/* <Circle cx={circleLocationX} cy={circleLocationY} r={r} color="cyan" /> */}
      <Text
        x={circleLocationX}
        y={circleLocationY}
        text="Hello World"
        font={font}
      />
      <Group
        color="lightblue"
        origin={{ x: 128, y: 128 }}
        // transform={[{ skewX: Math.PI / 6 }]}
      >
        <RoundedRect x={64} y={64} width={128} height={128} r={10} />
      </Group>

    </Canvas>
  );
}

const styles = StyleSheet.create({})