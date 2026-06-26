import React, { useRef, useState } from 'react';
import { Button, Image, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [capturedUri, setCapturedUri] = useState<string | null>(null);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
        <Text style={{ textAlign: 'center', marginBottom: 20 }}>
          We need camera permission to play the scavenger hunt.
        </Text>
        <Button title="Grant Camera Permission" onPress={requestPermission} />
      </View>
    );
  }

  async function takePicture() {
    const photo = await cameraRef.current?.takePictureAsync();
    if (photo?.uri) {
      setCapturedUri(photo.uri);
    }
  }

  if (capturedUri) {
    return (
      <View style={{ flex: 1 }}>
        <Image source={{ uri: capturedUri }} style={{ flex: 1 }} />
        <View style={{ padding: 12 }}>
          <Button title="Retake" onPress={() => setCapturedUri(null)} />
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView ref={cameraRef} style={{ flex: 1 }} facing="back">
        <View style={{ flex: 1, justifyContent: 'flex-end', padding: 20 }}>
          <Text style={{ color: 'white', textAlign: 'center', fontSize: 24 }}>
            Find Something Blue!
          </Text>
          <Button title="Take Picture" onPress={takePicture} />
        </View>
      </CameraView>
    </View>
  );
}
