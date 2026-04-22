import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useData } from '../../src/context/DataContext';
import { COLORS, SIZES, SHADOWS } from '../../src/constants/theme';
import BalanceCard from '../../src/components/BalanceCard';
import SpendingChart from '../../src/components/SpendingChart';
import TransactionItem from '../../src/components/TransactionItem';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { transactions, balance, totalIncome, totalExpenses, isLoaded } = useData();

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8);

  if (!isLoaded) {
    return (
      <View style={[styles.loadingContainer, { paddingTop: insets.top }]}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>BD</Text>
          </View>
          <View>
            <Text style={styles.appTitle}>Sovereign Ledger</Text>
            <Text style={styles.greeting}>Good morning, Bruno 👋</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.push('/liveness')}
          >
            <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="notifications-outline" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: SIZES.tabBarHeight + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Balance Card */}
        <BalanceCard
          balance={balance}
          income={totalIncome}
          expenses={totalExpenses}
        />

        {/* Spending Chart */}
        <SpendingChart transactions={transactions} />

        {/* Recent Transactions */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.transactionsList}>
          {recentTransactions.map((transaction, index) => (
            <View key={transaction.id}>
              <TransactionItem transaction={transaction} />
              {index < recentTransactions.length - 1 && (
                <View style={styles.transactionDivider} />
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        style={[styles.fab, { bottom: SIZES.tabBarHeight + (Platform.OS === 'ios' ? 40 : 20) }]}
        onPress={() => router.push('/transaction/add')}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={28} color={COLORS.textLight} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontFamily: 'Inter_500Medium',
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.paddingXl,
    paddingBottom: SIZES.paddingLg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.md,
    color: COLORS.textLight,
  },
  appTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.lg,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  greeting: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: SIZES.paddingLg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.paddingXl,
    marginBottom: SIZES.paddingSm,
  },
  sectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.lg,
    color: COLORS.textPrimary,
  },
  seeAllText: {
    fontFamily: 'Inter_500Medium',
    fontSize: SIZES.md,
    color: COLORS.accent,
  },
  transactionsList: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    marginHorizontal: SIZES.padding,
    paddingVertical: 4,
  },
  transactionDivider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginHorizontal: SIZES.padding,
  },
  fab: {
    position: 'absolute',
    right: SIZES.paddingXl,
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.large,
    shadowColor: COLORS.accent,
  },
});
