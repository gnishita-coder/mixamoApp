import { OrbitControls } from '@react-three/drei';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Asset } from 'expo-asset';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader';
import greetingFbx from '../assets/models/greeting.fbx';

// Renders the FBX model
function FBXModel({ uri }: { uri: string }) {
  const fbx = useLoader(FBXLoader, uri);

  // Optional: rotate the model
  useFrame(() => {
    if (fbx) fbx.rotation.y += 0.01;
  });

  // Optional: play animations if present
  if (fbx.animations && fbx.animations.length > 0) {
    const mixer = new THREE.AnimationMixer(fbx);
    const action = mixer.clipAction(fbx.animations[0]);
    action.play();

    useFrame((state, delta) => {
      mixer.update(delta);
    });
  }

  return <primitive object={fbx} />;
}

// Wrapper component to load FBX at runtime
export default function CharacterFBX() {
  const [modelUri, setModelUri] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const asset = Asset.fromModule(greetingFbx);
      await asset.downloadAsync();
      setModelUri(asset.localUri || asset.uri);
    })();
  }, []);

  if (!modelUri) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1, height: 400, marginVertical: 16 }}>
      <Canvas camera={{ position: [0, 2, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[0, 5, 5]} intensity={1} />
        <FBXModel uri={modelUri} />
        <OrbitControls />
      </Canvas>
    </View>
  );
}
