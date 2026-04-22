import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useData } from '../../src/context/DataContext';
import { COLORS, SIZES } from '../../src/constants/theme';

export default function LivenessIntroScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isVerified } = useData();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.textLight} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Biometric Security</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        {/* Face Illustration */}
        <View style={styles.faceCircle}>
          <View style={styles.faceInner}>
            <Ionicons
              name={isVerified ? 'shield-checkmark' : 'scan-outline'}
              size={64}
              color={isVerified ? COLORS.income : COLORS.accent}
            />
          </View>
          <View style={styles.scanLine} />
        </View>

        <Text style={styles.title}>
          {isVerified ? 'Identity Verified' : 'Face Verification'}
        </Text>
        <Text style={styles.subtitle}>
          {isVerified
            ? 'Your account is secured with biometric liveness. You can access all "Sovereign Ledger" features safely.'
            : 'To ensure your financial data stays private, please complete a quick facial liveness scan.'}
        </Text>

        {/* Steps */}
        {!isVerified && (
          <View style={styles.stepsContainer}>
            {[
              { icon: 'videocam-outline', text: 'Good lighting required' },
              { icon: 'glasses-outline', text: 'Remove eye-wear if possible' },
              { icon: 'scan-outline', text: 'Hold phone at eye level' },
            ].map((step, index) => (
              <View key={index} style={styles.stepItem}>
                <View style={[styles.stepIcon, { backgroundColor: COLORS.accentSoft }]}>
                  <Ionicons name={step.icon} size={18} color={COLORS.accent} />
                </View>
                <Text style={styles.stepText}>{step.text}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Action Button */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}>
        {isVerified ? (
          <TouchableOpacity
            style={[styles.mainBtn, { backgroundColor: COLORS.income }]}
            onPress={() => router.back()}
            activeOpacity={0.85}
          >
            <Text style={styles.mainBtnText}>Back to Dashboard</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.mainBtn}
            onPress={() => router.push('/liveness/scan')}
            activeOpacity={0.85}
          >
            <Text style={styles.mainBtnText}>Start Face Scan</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} style={{ marginLeft: 8 }} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.padding,
    paddingBottom: SIZES.paddingXl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    color: COLORS.textLight,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SIZES.paddingXxl,
  },
  faceCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 2,
    borderColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    backgroundColor: COLORS.card,
    position: 'relative',
    overflow: 'hidden',
  },
  faceInner: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanLine: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: COLORS.accent,
    top: '50%',
    opacity: 0.5,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.xxl,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  stepsContainer: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: 16,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  stepIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  stepText: {
    fontFamily: 'Inter_500Medium',
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
  },
  footer: {
    paddingHorizontal: SIZES.paddingXl,
  },
  mainBtn: {
    height: SIZES.buttonHeight,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  mainBtnText: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.base,
    color: COLORS.textLight,
  },
});
