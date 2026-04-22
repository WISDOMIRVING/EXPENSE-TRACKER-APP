import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { COLORS, SIZES } from '../../src/constants/theme';

const { width } = Dimensions.get('window');
const SCANNER_SIZE = width * 0.75;

export default function LivenessScanScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [permission, requestPermission] = useCameraPermissions();
  
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);

  const ringAnim = useRef(new Animated.Value(1)).current;
  const lineAnim = useRef(new Animated.Value(0)).current;

  const instructions = [
    'Position face in frame',
    'Blink slowly',
    'Turn head slightly right',
    'Smile for the camera',
    'Hold steady...',
  ];

  useEffect(() => {
    if (!permission || !permission.granted) return;

    // Pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(ringAnim, { toValue: 1.1, duration: 1000, useNativeDriver: true }),
        Animated.timing(ringAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();

    // Line animation for "scanning" effect
    Animated.loop(
      Animated.sequence([
        Animated.timing(lineAnim, { toValue: SCANNER_SIZE - 2, duration: 2500, useNativeDriver: false }),
        Animated.timing(lineAnim, { toValue: 0, duration: 2500, useNativeDriver: false }),
      ])
    ).start();

    // Simulation of liveness detection steps
    const stepInterval = setInterval(() => {
      setStep(prev => {
        if (prev < instructions.length - 1) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          return prev + 1;
        }
        clearInterval(stepInterval);
        return prev;
      });
    }, 3000);

    // Progress simulation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const next = prev + 0.5;
        if (next >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            router.replace('/liveness/result');
          }, 500);
          return 100;
        }
        return next;
      });
    }, 50);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, [permission]);

  if (!permission) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={COLORS.accent} />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, styles.center]}>
        <Ionicons name="camera-outline" size={64} color={COLORS.textSecondary} />
        <Text style={styles.permissionTitle}>Camera Access Required</Text>
        <Text style={styles.permissionSubtitle}>
          We need your permission to use the camera for identity verification.
        </Text>
        <TouchableOpacity style={styles.permissionBtn} onPress={requestPermission}>
          <Text style={styles.permissionBtnText}>Allow Camera</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.backLink} onPress={() => router.back()}>
          <Text style={styles.backLinkText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Simulation Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="close" size={24} color={COLORS.textLight} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Verifying Identity</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        {/* Real Camera Frame */}
        <View style={styles.scanContainer}>
          <Animated.View style={[styles.ring, { transform: [{ scale: ringAnim }] }]} />
          
          <View style={styles.cameraWrapper}>
            <CameraView 
              style={styles.camera} 
              facing="front"
              autofocus="on"
            />
            
            {/* Overlay */}
            <View style={styles.overlay}>
              <Animated.View style={[styles.scanLine, { top: lineAnim }]} />
              
              {/* Corner Markers */}
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
            </View>
          </View>
        </View>

        {/* Instructions */}
        <View style={styles.instructionContainer}>
          <Text style={styles.stepText}>{instructions[step]}</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{Math.floor(progress)}% Complete</Text>
        </View>
      </View>

      {/* Warning text */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}>
        <View style={styles.secureBadge}>
          <Ionicons name="shield-checkmark" size={14} color={COLORS.income} />
          <Text style={styles.secureText}>Secure Biometric Scan</Text>
        </View>
        <Text style={styles.warningText}>Keep your face inside the circle</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: SIZES.paddingXxl * 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.lg,
    color: COLORS.textPrimary,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanContainer: {
    width: SCANNER_SIZE + 40,
    height: SCANNER_SIZE + 40,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginBottom: 48,
  },
  ring: {
    position: 'absolute',
    width: SCANNER_SIZE + 20,
    height: SCANNER_SIZE + 20,
    borderRadius: (SCANNER_SIZE + 20) / 2,
    borderWidth: 2,
    borderColor: 'rgba(0, 122, 255, 0.3)',
  },
  cameraWrapper: {
    width: SCANNER_SIZE,
    height: SCANNER_SIZE,
    borderRadius: SCANNER_SIZE / 2,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: COLORS.accent,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanLine: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: COLORS.accent,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  corner: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderColor: COLORS.accent,
  },
  topLeft: { top: 40, left: 40, borderTopWidth: 4, borderLeftWidth: 4 },
  topRight: { top: 40, right: 40, borderTopWidth: 4, borderRightWidth: 4 },
  bottomLeft: { bottom: 40, left: 40, borderBottomWidth: 4, borderLeftWidth: 4 },
  bottomRight: { bottom: 40, right: 40, borderBottomWidth: 4, borderRightWidth: 4 },
  instructionContainer: {
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: SIZES.paddingXxl,
  },
  stepText: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.xl,
    color: COLORS.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
  },
  progressBarBg: {
    width: '100%',
    height: 6,
    backgroundColor: COLORS.card,
    borderRadius: 3,
    marginBottom: 12,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.accent,
    borderRadius: 3,
  },
  progressText: {
    fontFamily: 'Inter_500Medium',
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  footer: {
    alignItems: 'center',
  },
  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.incomeLight,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: SIZES.radiusFull,
    marginBottom: 8,
  },
  secureText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.xs,
    color: COLORS.income,
    marginLeft: 4,
  },
  warningText: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
  },
  permissionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.xl,
    color: COLORS.textPrimary,
    marginTop: 20,
    marginBottom: 8,
  },
  permissionSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  permissionBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: SIZES.radiusMd,
    marginBottom: 16,
  },
  permissionBtnText: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.base,
    color: COLORS.textLight,
  },
  backLink: {
    padding: 8,
  },
  backLinkText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.md,
    color: COLORS.textMuted,
  },
});
