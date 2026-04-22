import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useData } from '../../src/context/DataContext';
import { COLORS, SIZES } from '../../src/constants/theme';
import { exportTransactionsToCSV } from '../../src/utils/export';

const CURRENCIES = [
  { code: 'USD', symbol: '$' },
  { code: 'GBP', symbol: '£' },
  { code: 'EUR', symbol: '€' },
  { code: 'NGN', symbol: '₦' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isVerified, resetAll, transactions, totalIncome, totalExpenses, currency, setCurrency, formatCurrency } = useData();

  const menuItems = [
    { icon: 'shield-checkmark', label: 'Face Verification', subtitle: isVerified ? 'Verified ✓' : 'Not verified', color: isVerified ? COLORS.income : COLORS.warning, onPress: () => router.push('/liveness') },
    { icon: 'repeat', label: 'Manage Recurring', subtitle: 'Bills & subscriptions', color: COLORS.accent, onPress: () => router.push('/manage-charges') },
    { icon: 'download', label: 'Export Data', subtitle: 'Download as CSV', color: '#5E5CE6', onPress: () => exportTransactionsToCSV(transactions) },
    { icon: 'notifications', label: 'Notifications', subtitle: 'Budget alerts & reminders', color: COLORS.warning, onPress: () => Alert.alert('Notifications', 'Notification settings coming soon!') },
    { icon: 'information-circle', label: 'About', subtitle: 'Version 1.0.0', color: COLORS.textSecondary, onPress: () => Alert.alert('About', 'Sovereign Ledger v1.0.0\nExpense Tracker App') },
  ];

  const handleReset = () => {
    Alert.alert('Reset All Data', 'This will reset everything to demo data. Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: () => resetAll() },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: SIZES.tabBarHeight + 40 }} showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatarLarge}><Text style={styles.avatarLargeText}>BD</Text></View>
          <Text style={styles.profileName}>Bruno Dombry</Text>
          <Text style={styles.profileEmail}>bruno.dombry@email.com</Text>
          {isVerified && (
            <View style={styles.verifiedBadge}>
              <Ionicons name="shield-checkmark" size={14} color={COLORS.income} />
              <Text style={styles.verifiedText}>Identity Verified</Text>
            </View>
          )}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{transactions.length}</Text>
              <Text style={styles.statLabel}>Transactions</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: COLORS.income }]}>{formatCurrency(totalIncome)}</Text>
              <Text style={styles.statLabel}>Income</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: COLORS.expense }]}>{formatCurrency(totalExpenses)}</Text>
              <Text style={styles.statLabel}>Spent</Text>
            </View>
          </View>
        </View>

        <View style={styles.menuCard}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuTitle}>Currency Setting</Text>
          </View>
          <View style={styles.currencyRow}>
            {CURRENCIES.map((c) => (
              <TouchableOpacity
                key={c.code}
                style={[styles.currencyBtn, currency === c.code && styles.currencyBtnActive]}
                onPress={() => setCurrency(c.code)}
              >
                <Text style={[styles.currencySymbol, currency === c.code && styles.currencySymbolActive]}>
                  {c.symbol}
                </Text>
                <Text style={[styles.currencyCode, currency === c.code && styles.currencyCodeActive]}>
                  {c.code}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={item.label} style={[styles.menuItem, index < menuItems.length - 1 && styles.menuItemBorder]} onPress={item.onPress} activeOpacity={0.7}>
              <View style={[styles.menuIcon, { backgroundColor: `${item.color}20` }]}>
                <Ionicons name={item.icon} size={20} color={item.color} />
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
          <Ionicons name="refresh" size={18} color={COLORS.expense} />
          <Text style={styles.resetText}>Reset to Demo Data</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { backgroundColor: COLORS.primary, paddingHorizontal: SIZES.paddingXl, paddingBottom: SIZES.paddingXl },
  headerTitle: { fontFamily: 'Inter_700Bold', fontSize: SIZES.xxl, color: COLORS.textLight },
  profileCard: {
    marginHorizontal: SIZES.padding, marginTop: SIZES.paddingLg,
    backgroundColor: COLORS.card, borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingXl, alignItems: 'center',
  },
  avatarLarge: { width: 72, height: 72, borderRadius: 22, backgroundColor: COLORS.accent, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  avatarLargeText: { fontFamily: 'Inter_700Bold', fontSize: SIZES.xxl, color: COLORS.textLight },
  profileName: { fontFamily: 'Inter_700Bold', fontSize: SIZES.xl, color: COLORS.textPrimary, marginBottom: 4 },
  profileEmail: { fontFamily: 'Inter_400Regular', fontSize: SIZES.md, color: COLORS.textSecondary, marginBottom: 12 },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.incomeLight, paddingHorizontal: 14, paddingVertical: 6, borderRadius: SIZES.radiusFull, marginBottom: 16 },
  verifiedText: { fontFamily: 'Inter_500Medium', fontSize: SIZES.sm, color: COLORS.income, marginLeft: 6 },
  statsRow: { flexDirection: 'row', marginTop: 8, width: '100%' },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontFamily: 'Inter_700Bold', fontSize: SIZES.lg, color: COLORS.textPrimary, marginBottom: 2 },
  statLabel: { fontFamily: 'Inter_400Regular', fontSize: SIZES.xs, color: COLORS.textSecondary },
  statDivider: { width: 1, height: 32, backgroundColor: COLORS.divider },
  menuTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
  },
  currencyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: SIZES.padding,
    gap: 10,
  },
  currencyBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.divider,
  },
  currencyBtnActive: {
    backgroundColor: COLORS.accentSoft,
    borderColor: COLORS.accent,
  },
  currencySymbol: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.lg,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  currencySymbolActive: {
    color: COLORS.accent,
  },
  currencyCode: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    color: COLORS.textMuted,
  },
  currencyCodeActive: {
    color: COLORS.accent,
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: SIZES.padding },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.divider },
  menuIcon: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  menuText: { flex: 1 },
  menuLabel: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.md, color: COLORS.textPrimary, marginBottom: 2 },
  menuSubtitle: { fontFamily: 'Inter_400Regular', fontSize: SIZES.sm, color: COLORS.textSecondary },
  resetBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginHorizontal: SIZES.padding, marginTop: SIZES.paddingXl, padding: SIZES.padding, borderRadius: SIZES.radius, borderWidth: 1, borderColor: COLORS.expenseLight, borderStyle: 'dashed' },
  resetText: { fontFamily: 'Inter_500Medium', fontSize: SIZES.md, color: COLORS.expense, marginLeft: 8 },
});
