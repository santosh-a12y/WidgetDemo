import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  NativeModules,
  Alert,
} from 'react-native';

const { SharedStorage } = NativeModules;

const App = () => {
  const [inputText, setInputText] = useState('');

  const updateWidget = () => {
    try {
      if (!NativeModules.SharedStorage) {
        throw new Error('NativeModule.SharedStorage is undefined. Make sure you have rebuilt the app and added the native files to the project.');
      }
      SharedStorage.set(inputText);
      Alert.alert('Success', 'Widget Updated!');
    } catch (error: any) {
      console.error('Error updating widget:', error);
      Alert.alert('Error', `Failed to update widget: ${error.message}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Widget Demo 2025</Text>
        <Text style={styles.label}>Enter text to show on Widget:</Text>
        <TextInput
          style={styles.input}
          placeholder="Type something..."
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity style={styles.button} onPress={updateWidget}>
          <Text style={styles.buttonText}>Update Widget</Text>
        </TouchableOpacity>
        
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            This version uses custom Native Modules (SharedStorage) for direct communication with widgets.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    marginTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: '#666',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  infoBox: {
    marginTop: 40,
    padding: 15,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
  },
  infoText: {
    color: '#1976d2',
    textAlign: 'center',
    fontSize: 14,
  },
});

export default App;
