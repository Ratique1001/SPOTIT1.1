import React, { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { CameraType, CameraView, FlashMode, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";

import { palette, radius, shadow, spacing, type } from "@/theme/tokens";

export function CameraScreen() {
  const router = useRouter();
  const cameraRef = useRef<CameraView | null>(null);

  const [permission, requestPermission] = useCameraPermissions();
  const [isActive, setIsActive] = useState(true);
  const [isCapturing, setIsCapturing] = useState(false);
  const [facing, setFacing] = useState<CameraType>("back");
  const [flash, setFlash] = useState<FlashMode>("off");

  useFocusEffect(
    useCallback(() => {
      setIsActive(true);
      return () => setIsActive(false);
    }, []),
  );

  const handleCapture = async () => {
    if (!cameraRef.current || isCapturing) return;

    try {
      setIsCapturing(true);
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.9,
        skipProcessing: true,
      });

      if (photo?.uri) {
        router.push({ pathname: "/result", params: { imageUri: photo.uri } });
      }
    } catch {
      Alert.alert("Capture failed", "Please try taking the photo again.");
    } finally {
      setIsCapturing(false);
    }
  };

  const handleGalleryOpen = async () => {
    const mediaPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!mediaPermission.granted) {
      Alert.alert("Gallery permission needed", "Enable photos access to continue.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      const pickedUri = result.assets[0]?.uri;
      if (pickedUri) {
        router.push({ pathname: "/result", params: { imageUri: pickedUri } });
      }
    }
  };

  const toggleFlash = () => {
    setFlash((current) => (current === "off" ? "on" : "off"));
  };

  const switchCamera = () => {
    setFacing((current) => (current === "back" ? "front" : "back"));
  };

  if (!permission) {
    return (
      <View style={styles.loadingRoot}>
        <ActivityIndicator color={palette.white} />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.permissionRoot}>
        <Text style={styles.permissionTitle}>Camera Access</Text>
        <Text style={styles.permissionSubtitle}>
          Spotit opens directly in camera mode. Grant access to start spotting products.
        </Text>
        <Pressable style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Enable Camera</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.root}>
      <CameraView
        ref={(ref) => {
          cameraRef.current = ref;
        }}
        style={StyleSheet.absoluteFill}
        facing={facing}
        flash={flash}
        active={isActive}
      />

      <View style={styles.overlayTop} />
      <View style={styles.overlayBottom} />

      <SafeAreaView style={styles.safe}>
        <View style={styles.topControls}>
          <IconControl onPress={toggleFlash} icon={flash === "on" ? "flash" : "flash-off"} />
          <View style={styles.titleWrap}>
            <Text style={styles.brand}>spotit</Text>
            <Text style={styles.tagline}>See it. Spot it. Get it.</Text>
          </View>
          <IconControl onPress={switchCamera} icon="camera-reverse-outline" />
        </View>

        <View style={styles.bottomControls}>
          <IconControl onPress={handleGalleryOpen} icon="images-outline" />
          <Pressable
            onPress={handleCapture}
            style={({ pressed }) => [styles.shutterOuter, pressed && styles.shutterOuterPressed]}
          >
            <View style={styles.shutterInner} />
          </Pressable>
          <IconControl onPress={switchCamera} icon="sync-outline" />
        </View>
      </SafeAreaView>

      {isCapturing ? (
        <View style={styles.captureLoader}>
          <ActivityIndicator color={palette.white} />
        </View>
      ) : null}
    </View>
  );
}

function IconControl({
  icon,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.iconControl}>
      <Ionicons name={icon} size={22} color={palette.white} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.black,
  },
  safe: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.md,
    paddingBottom: 110,
  },
  overlayTop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.1)",
    height: 180,
  },
  overlayBottom: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 220,
    backgroundColor: "rgba(0,0,0,0.24)",
  },
  topControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  titleWrap: {
    alignItems: "center",
    gap: 2,
  },
  brand: {
    ...type.subtitle,
    color: palette.white,
    fontWeight: "700",
    letterSpacing: 0.3,
    textTransform: "lowercase",
  },
  tagline: {
    ...type.caption,
    color: "rgba(255,255,255,0.72)",
  },
  iconControl: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: "rgba(0,0,0,0.28)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.24)",
    alignItems: "center",
    justifyContent: "center",
  },
  bottomControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  shutterOuter: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "rgba(255,255,255,0.16)",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.42)",
    alignItems: "center",
    justifyContent: "center",
  },
  shutterOuterPressed: {
    transform: [{ scale: 0.96 }],
  },
  shutterInner: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: palette.white,
  },
  captureLoader: {
    position: "absolute",
    top: "50%",
    alignSelf: "center",
    backgroundColor: "rgba(0,0,0,0.42)",
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    ...shadow.subtle,
  },
  loadingRoot: {
    flex: 1,
    backgroundColor: palette.black,
    alignItems: "center",
    justifyContent: "center",
  },
  permissionRoot: {
    flex: 1,
    backgroundColor: palette.black,
    paddingHorizontal: spacing.screen,
    justifyContent: "center",
    gap: spacing.md,
  },
  permissionTitle: {
    ...type.title,
    color: palette.white,
  },
  permissionSubtitle: {
    ...type.body,
    color: "rgba(255,255,255,0.72)",
  },
  permissionButton: {
    marginTop: spacing.sm,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm,
    backgroundColor: palette.accent,
    alignItems: "center",
  },
  permissionButtonText: {
    ...type.body,
    color: palette.black,
    fontWeight: "700",
  },
});
