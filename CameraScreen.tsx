import React, { useState } from 'react'
import { StyleSheet, View, useWindowDimensions } from 'react-native'
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useFrameOutput,
} from 'react-native-vision-camera'
import { useResizer } from 'react-native-vision-camera-resizer'
import { scheduleOnRN } from 'react-native-worklets'
import { useTensorflowModel } from 'react-native-fast-tflite'
import { SafeAreaView } from 'react-native-safe-area-context'
// import { BoundingBox } from '../components/BoundingBox'
// import { COCO_LABELS } from '../utils/labels'
import { BoundingBox } from './BoundingBox'
import { COCO_LABELS } from './label'

export function CameraScreen() {
  const { hasPermission, requestPermission } = useCameraPermission()
  const device = useCameraDevice('back')
  const { width: previewWidth, height: previewHeight } = useWindowDimensions()
  const [detections, setDetections] = useState([])

  // 1. Load model
  const objectDetection = useTensorflowModel(
    require('./assets/ssd_mobilenet_v2.tflite'),
    [] // delegates array — pass ['gpu'] to enable GPU
  )
  const model = objectDetection.state === 'loaded' ? objectDetection.model : undefined

  // 2. Configure resizer once — options are fixed, not per-frame
  //    SSD MobileNet v2 input: [1, 300, 300, 3] uint8 — HWC → interleaved
  const { resizer } = useResizer({
    width: 300,
    height: 300,
    channelOrder: 'rgb',
    dataType: 'uint8',        // model expects uint8
    scaleMode: 'cover',       // crop-center to fill 300x300
    pixelLayout: 'interleaved', // HWC — [1, 300, 300, 3]
  })

  // 3. Frame output — yuv is most efficient; resizer converts internally
  const frameOutput = useFrameOutput({
    pixelFormat: 'yuv',
    onFrame(frame) {
      'worklet'
      console.log("MODEL", model, resizer);
      if (model == null || resizer == null) {
        frame.dispose()
        return
      }
      console.log("MODEL 123", model, resizer);
      let resized
      // try {
      //   // Resize + convert YUV → RGB uint8 [300×300×3]
      //   resized = resizer.resize(frame)
      //   const buffer = resized.getPixelBuffer() // ArrayBuffer → TFLite input

      //   // Run inference synchronously on this worklet thread
      //   const outputs = model.runSync([buffer])

      //   // SSD MobileNet V2 outputs:
      //   // [0] boxes   — Float32Array, shape [1, 10, 4], values [ymin, xmin, ymax, xmax] normalized 0–1
      //   // [1] classes — Float32Array, shape [1, 10]
      //   // [2] scores  — Float32Array, shape [1, 10]
      //   // [3] count   — Float32Array, shape [1]
      //   const boxes   = outputs[0]
      //   const classes = outputs[1]
      //   const scores  = outputs[2]
      //   const numDets = Math.round(outputs[3][0])

      //   const results = []
      //   for (let i = 0; i < numDets; i++) {
      //     if (scores[i] < 0.5) continue
      //     results.push({
      //       ymin:  boxes[i * 4],
      //       xmin:  boxes[i * 4 + 1],
      //       ymax:  boxes[i * 4 + 2],
      //       xmax:  boxes[i * 4 + 3],
      //       label: COCO_LABELS[Math.round(classes[i])],
      //       score: scores[i],
      //     })
      //   }

      //   // Post results back to React state — scheduleOnRN is the V5 way
      //   scheduleOnRN(() => { setDetections(results) })
      // } finally {
      //   resized?.dispose() // always dispose ResizedFrame
      //   frame.dispose()    // always dispose Frame
      // }
    },
  })

  if (!hasPermission) {
    requestPermission()
    return null
  }
  if (!device) return null

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {/* <Camera
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={true}
          outputs={[frameOutput]}  // V5: outputs array, not frameProcessor prop
        /> */}
        {/* <View style={StyleSheet.absoluteFill} pointerEvents="none">
          {detections.map((det, i) => (
            <BoundingBox
              key={i}
              box={det}
              previewWidth={previewWidth}
              previewHeight={previewHeight}
            />
          ))}
        </View> */}
      </View>
    </SafeAreaView>
  )
}