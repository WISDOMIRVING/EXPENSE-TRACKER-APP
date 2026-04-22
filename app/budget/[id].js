import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useData } from '../../src/context/DataContext';
import { COLORS, SIZES, CATEGORIES } from '../../src/constants/theme';
import { formatCurrency, calcPercentage } from '../../src/utils/formatters';
import TransactionItem from '../../src/components/TransactionItem';

export default function BudgetDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { budgets, transactions, deleteBudget } = useData();

  const budget = useMemo(() => 
    budgets.find(b => b.id === id), 
    [budgets, id]
  );

  const budgetTxns = useMemo(() => {
    if (!budget) return [];
    return transactions
      .filter(t => t.type === 'expense' && t.category === budget.category)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [budget, transactions]);

  if (!budget) return null;

  const spent = budgetTxns.reduce((sum, t) => sum + t.amount, 0);
  const percentage = calcPercentage(spent, budget.limit);
  const remaining = Math.max(0, budget.limit - spent);
  const isOver = spent > budget.limit;
  const cat = CATEGORIES.find(c => c.id === budget.category) || CATEGORIES[CATEGORIES.length - 1];

  const handleDelete = () => {
    Alert.alert(
      'Delete Budget',
      'Are you sure you want to delete this budget?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteBudget(budget.id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.textLight} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Budget Details</Text>
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Ionicons name="trash-outline" size={20} color={COLORS.expense} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Progress Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.catIcon, { backgroundColor: cat.bgColor }]}>
              <Ionicons name={cat.icon} size={24} color={cat.color} />
            </View>
            <View style={styles.catInfo}>
              <Text style={styles.catName}>{cat.name}</Text>
              <Text style={styles.catPeriod}>Monthly Budget</Text>
            </View>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Spent</Text>
              <Text style={[styles.statValue, { color: isOver ? COLORS.expense : COLORS.textPrimary }]}>
                {formatCurrency(spent)}
              </Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Remaining</Text>
              <Text style={[styles.statValue, { color: COLORS.income }]}>
                {formatCurrency(remaining)}
              </Text>
            </View>
          </View>

          <View style={styles.progressSection}>
            <View style={styles.progressBg}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    width: `${Math.min(percentage, 100)}%`,
                    backgroundColor: isOver ? COLORS.expense : percentage > 85 ? COLORS.warning : cat.color 
                  }
                ]} 
              />
            </View>
            <View style={styles.progressLabels}>
              <Text style={styles.percText}>{percentage.toFixed(0)}% used</Text>
              <Text style={styles.limitText}>Total {formatCurrency(budget.limit)}</Text>
            </View>
          </View>
        </View>

        {/* Transactions list */}
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionTitle}>Transactions</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{budgetTxns.length}</Text>
          </View>
        </View>

        <View style={styles.listCard}>
          {budgetTxns.map((txn, idx) => (
            <View key={txn.id}>
              <TransactionItem transaction={txn} />
              {idx < budgetTxns.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
          {budgetTxns.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No transactions in this category yet</Text>
            </View>
          )}
        </View>
      </ScrollView>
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
  deleteBtn: {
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
  card: {
    margin: SIZES.padding,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingXl,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  catIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  catName: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.lg,
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  catPeriod: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  statValue: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.xl,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.divider,
    marginHorizontal: 20,
    alignSelf: 'center',
  },
  progressSection: {
    marginTop: 8,
  },
  progressBg: {
    height: 10,
    backgroundColor: COLORS.divider,
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  percText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.sm,
    color: COLORS.textPrimary,
  },
  limitText: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.paddingXl,
    marginBottom: SIZES.padding,
  },
  sectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.lg,
    color: COLORS.textPrimary,
    marginRight: 10,
  },
  countBadge: {
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: SIZES.radiusSm,
  },
  countText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.xs,
    color: COLORS.accent,
  },
  listCard: {
    backgroundColor: COLORS.card,
    marginHorizontal: SIZES.padding,
    borderRadius: SIZES.radiusLg,
    overflow: 'hidden',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginHorizontal: SIZES.padding,
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
  },
});
