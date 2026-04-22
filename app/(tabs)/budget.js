import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useData } from '../../src/context/DataContext';
import { COLORS, SIZES, CATEGORIES } from '../../src/constants/theme';
import { formatCurrency, calcPercentage, getMonthName } from '../../src/utils/formatters';

export default function BudgetScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { budgets, transactions } = useData();

  const monthName = getMonthName(new Date().getMonth());

  const budgetData = useMemo(() => {
    return budgets.map(budget => {
      const spent = transactions
        .filter(t => t.type === 'expense' && t.category === budget.category)
        .reduce((sum, t) => sum + t.amount, 0);
      const cat = CATEGORIES.find(c => c.id === budget.category) || CATEGORIES[CATEGORIES.length - 1];
      const percentage = calcPercentage(spent, budget.limit);
      return {
        ...budget, spent,
        remaining: Math.max(0, budget.limit - spent),
        percentage: Math.min(percentage, 100),
        isOverBudget: spent > budget.limit,
        category: cat,
      };
    });
  }, [budgets, transactions]);

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgetData.reduce((sum, b) => sum + b.spent, 0);

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.headerTitle}>{monthName} Budgets</Text>
        <Text style={styles.headerSubtitle}>Manage your spending limits</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: SIZES.tabBarHeight + 40 }} showsVerticalScrollIndicator={false}>
        {/* Total Budget Card */}
        <View style={styles.totalCard}>
          <View style={styles.totalRow}>
            <View>
              <Text style={styles.totalLabel}>Total Budget</Text>
              <Text style={styles.totalAmount}>{formatCurrency(totalBudget)}</Text>
            </View>
            <View style={styles.totalRight}>
              <Text style={styles.totalLabel}>Spent</Text>
              <Text style={[styles.totalAmount, { color: COLORS.expense }]}>{formatCurrency(totalSpent)}</Text>
            </View>
          </View>
          <View style={styles.totalProgress}>
            <View style={styles.totalProgressBg}>
              <View style={[styles.totalProgressFill, {
                width: `${Math.min(calcPercentage(totalSpent, totalBudget), 100)}%`,
                backgroundColor: totalSpent > totalBudget ? COLORS.expense : COLORS.accent,
              }]} />
            </View>
            <Text style={styles.totalProgressText}>
              {formatCurrency(Math.max(0, totalBudget - totalSpent))} remaining
            </Text>
          </View>
        </View>

        {budgetData.map((budget) => (
          <TouchableOpacity key={budget.id} style={styles.budgetCard} onPress={() => router.push(`/budget/${budget.id}`)} activeOpacity={0.7}>
            <View style={styles.budgetHeader}>
              <View style={[styles.budgetIcon, { backgroundColor: budget.category.bgColor }]}>
                <Ionicons name={budget.category.icon} size={20} color={budget.category.color} />
              </View>
              <View style={styles.budgetInfo}>
                <Text style={styles.budgetName}>{budget.category.name}</Text>
                <Text style={styles.budgetRange}>{formatCurrency(budget.spent)} of {formatCurrency(budget.limit)}</Text>
              </View>
              <View style={styles.budgetStatus}>
                {budget.isOverBudget ? (
                  <View style={styles.overBudgetBadge}><Text style={styles.overBudgetText}>Over</Text></View>
                ) : (
                  <Text style={styles.remainingText}>{formatCurrency(budget.remaining)}</Text>
                )}
              </View>
            </View>
            <View style={styles.budgetProgress}>
              <View style={[styles.budgetProgressFill, {
                width: `${budget.percentage}%`,
                backgroundColor: budget.isOverBudget ? COLORS.expense : budget.percentage > 75 ? COLORS.warning : budget.category.color,
              }]} />
            </View>
          </TouchableOpacity>
        ))}

        {budgetData.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="pie-chart-outline" size={48} color={COLORS.textSecondary} />
            <Text style={styles.emptyTitle}>No budgets yet</Text>
            <Text style={styles.emptySubtitle}>Create your first budget to start tracking</Text>
          </View>
        )}
      </ScrollView>

      <TouchableOpacity
        style={[styles.fab, { bottom: SIZES.tabBarHeight + (Platform.OS === 'ios' ? 40 : 20) }]}
        onPress={() => router.push('/budget/create')}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={28} color={COLORS.textLight} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { backgroundColor: COLORS.primary, paddingHorizontal: SIZES.paddingXl, paddingBottom: SIZES.paddingXl },
  headerTitle: { fontFamily: 'Inter_700Bold', fontSize: SIZES.xxl, color: COLORS.textLight },
  headerSubtitle: { fontFamily: 'Inter_400Regular', fontSize: SIZES.md, color: COLORS.textSecondary, marginTop: 4 },
  totalCard: {
    marginHorizontal: SIZES.padding, marginTop: SIZES.paddingLg,
    backgroundColor: COLORS.card, borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingXl, marginBottom: SIZES.padding,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SIZES.padding },
  totalRight: { alignItems: 'flex-end' },
  totalLabel: { fontFamily: 'Inter_400Regular', fontSize: SIZES.sm, color: COLORS.textSecondary, marginBottom: 4 },
  totalAmount: { fontFamily: 'Inter_700Bold', fontSize: SIZES.xl, color: COLORS.textPrimary },
  totalProgress: { marginTop: 4 },
  totalProgressBg: { height: 8, backgroundColor: COLORS.divider, borderRadius: 4, overflow: 'hidden', marginBottom: 8 },
  totalProgressFill: { height: '100%', borderRadius: 4 },
  totalProgressText: { fontFamily: 'Inter_400Regular', fontSize: SIZES.sm, color: COLORS.textSecondary, textAlign: 'right' },
  budgetCard: {
    marginHorizontal: SIZES.padding,
    backgroundColor: COLORS.card, borderRadius: SIZES.radiusMd,
    padding: SIZES.padding, marginBottom: SIZES.paddingSm,
  },
  budgetHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  budgetIcon: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  budgetInfo: { flex: 1 },
  budgetName: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.md, color: COLORS.textPrimary, marginBottom: 2 },
  budgetRange: { fontFamily: 'Inter_400Regular', fontSize: SIZES.sm, color: COLORS.textSecondary },
  budgetStatus: { alignItems: 'flex-end' },
  remainingText: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.md, color: COLORS.income },
  overBudgetBadge: { backgroundColor: COLORS.expenseLight, paddingHorizontal: 10, paddingVertical: 3, borderRadius: SIZES.radiusFull },
  overBudgetText: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.xs, color: COLORS.expense },
  budgetProgress: { height: 6, backgroundColor: COLORS.divider, borderRadius: 3, overflow: 'hidden' },
  budgetProgressFill: { height: '100%', borderRadius: 3 },
  emptyState: { alignItems: 'center', paddingVertical: 60 },
  emptyTitle: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.lg, color: COLORS.textPrimary, marginTop: SIZES.padding },
  emptySubtitle: { fontFamily: 'Inter_400Regular', fontSize: SIZES.md, color: COLORS.textSecondary, marginTop: 4 },
  fab: {
    position: 'absolute', right: SIZES.paddingXl, width: 58, height: 58,
    borderRadius: 18, backgroundColor: COLORS.accent,
    justifyContent: 'center', alignItems: 'center',
    ...{ shadowColor: COLORS.accent, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 24, elevation: 8 },
  },
});
