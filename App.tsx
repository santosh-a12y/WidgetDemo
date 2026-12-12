// import React, { useState } from 'react';
// import {
//   SafeAreaView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
//   NativeModules,
//   Alert,
// } from 'react-native';

// const { SharedStorage } = NativeModules;

// const App = () => {
//   const [inputText, setInputText] = useState('');

//   const updateWidget = () => {
//     try {
//       if (!NativeModules.SharedStorage) {
//         throw new Error('NativeModule.SharedStorage is undefined. Make sure you have rebuilt the app and added the native files to the project.');
//       }
//       SharedStorage.set(inputText);
//       Alert.alert('Success', 'Widget Updated!');
//     } catch (error: any) {
//       console.error('Error updating widget:', error);
//       Alert.alert('Error', `Failed to update widget: ${error.message}`);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.content}>
//         <Text style={styles.title}>Widget Demo 2025</Text>
//         <Text style={styles.label}>Enter text to show on Widget:</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Type something..."
//           value={inputText}
//           onChangeText={setInputText}
//         />
//         <TouchableOpacity style={styles.button} onPress={updateWidget}>
//           <Text style={styles.buttonText}>Update Widget</Text>
//         </TouchableOpacity>
        
//         <View style={styles.infoBox}>
//           <Text style={styles.infoText}>
//             This version uses custom Native Modules (SharedStorage) for direct communication with widgets.
//           </Text>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f5f5f5',
//   },
//   content: {
//     padding: 20,
//     marginTop: 50,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     marginBottom: 30,
//     textAlign: 'center',
//     color: '#333',
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 10,
//     color: '#666',
//   },
//   input: {
//     backgroundColor: '#fff',
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 8,
//     padding: 15,
//     fontSize: 16,
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: '#007AFF',
//     padding: 15,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: '600',
//   },
//   infoBox: {
//     marginTop: 40,
//     padding: 15,
//     backgroundColor: '#e3f2fd',
//     borderRadius: 8,
//   },
//   infoText: {
//     color: '#1976d2',
//     textAlign: 'center',
//     fontSize: 14,
//   },
// });

// export default App;
// =-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// import React, { useEffect } from 'react'
// import { Camera, useCameraDevice, useCameraPermission, usePhotoOutput } from 'react-native-vision-camera'

// function App() {
//   const { hasPermission, requestPermission } = useCameraPermission()
//   const photoOutput = usePhotoOutput()

//   useEffect(() => {
//     if (!hasPermission) requestPermission()
//   }, [hasPermission, requestPermission])

//   const device = useCameraDevice('back')  
//   if (!device) return null

//   return (
//     <Camera
//       style={{ flex: 1 }}
//       isActive={true}
//       device={device}
//       outputs={[photoOutput]}
//     />
//   )
// }

// export default App

import 'react-native-vision-camera-worklets'
import * as React from 'react';

import {
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  Platform,
} from 'react-native';
import {
  Tensor,
  TensorflowModel,
  useTensorflowModel,
} from 'react-native-fast-tflite';
import { NitroModules } from 'react-native-nitro-modules';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  // useFrameProcessor,
} from 'react-native-vision-camera';
import { CameraScreen } from './CameraScreen';

function tensorToString(tensor: Tensor): string {
  return `\n  - ${tensor.dataType} ${tensor.name}[${tensor.shape}]`;
}
function modelToString(model: TensorflowModel): string {
  return (
    `TFLite Model (${model.delegates.join(', ')}):\n` +
    `- Inputs: ${model.inputs.map(tensorToString).join('')}\n` +
    `- Outputs: ${model.outputs.map(tensorToString).join('')}`
  );
}

export default function App(): React.ReactNode {
  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice('back');

  // from https://www.kaggle.com/models/tensorflow/efficientdet/frameworks/tfLite
  // const model = useTensorflowModel(
  //   require('./assets/efficientdet.tflite'),
  //   Platform.OS === 'ios' ? ['core-ml'] : [],
  // );
  // const actualModel = model.state === 'loaded' ? model.model : undefined;
  // // Nitro HybridObjects use jsi::NativeState which is not directly accessible
  // // in VisionCamera's worklet runtime. Boxing converts the HybridObject into a
  // // jsi::HostObject so it can safely cross the worklet boundary. Call .unbox()
  // // inside the worklet to recover the full TfliteModel.
  // const boxedModel = React.useMemo(
  //   () => (actualModel != null ? NitroModules.box(actualModel) : undefined),
  //   [actualModel],
  // );

  // React.useEffect(() => {
  //   if (actualModel == null) return;
  //   console.log(`Model loaded! Shape:\n${modelToString(actualModel)}]`);
  // }, [actualModel]);

  // const { resize } = useResizePlugin();

  // const frameProcessor = useFrameProcessor(
  //   frame => {
  //     'worklet';
  //     if (boxedModel == null) {
  //       // model is still loading...
  //       return;
  //     }

  //     // Unbox the HybridObject inside the worklet to access runSync
  //     const tflite = boxedModel.unbox();
  //     console.log(`Running inference on ${frame}`);
  //     const resized = resize(frame, {
  //       scale: {
  //         width: 320,
  //         height: 320,
  //       },
  //       pixelFormat: 'rgb',
  //       dataType: 'uint8',
  //     });
  //     const inputBuffer = resized.buffer.slice(
  //       resized.byteOffset,
  //       resized.byteOffset + resized.byteLength,
  //     );
  //     const result = tflite.runSync([inputBuffer]);
  //     const num_detections = new Float32Array(result[3])[0] ?? 0;
  //     console.log('Result: ' + num_detections);
  //   },
  //   [boxedModel],
  // );

  React.useEffect(() => {
    requestPermission();
  }, [requestPermission]);

  // console.log(`Model: ${model.state} (${model.model != null})`);

  return (
    // <View style={styles.container}>
    //   {hasPermission && device != null ? (
    //     // <Camera
    //     //   device={device}
    //     //   style={StyleSheet.absoluteFill}
    //     //   isActive={true}
    //     //   // frameProcessor={frameProcessor}
    //     //   // pixelFormat="yuv"
    //     // />
    //     <CameraScreen />
    //   ) : (
    //     <Text>No Camera available.</Text>
    //   )}

    //   {model.state === 'loading' && (
    //     <ActivityIndicator size="small" color="white" />
    //   )}

    //   {model.state === 'error' && (
    //     <Text>Failed to load model! {model.error.message}</Text>
    //   )}
    // </View>
    <CameraScreen />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});