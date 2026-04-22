import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../../src/constants/theme';
import { formatCurrency } from '../../src/utils/formatters';
import { useData } from '../../src/context/DataContext';

export default function BalanceCard({ balance, income, expenses }) {
  const { formatCurrency } = useData();
  const changeAmount = income - expenses;
  const changePercent = income > 0 ? ((changeAmount / income) * 100).toFixed(1) : 0;
  const isPositive = changeAmount >= 0;

  return (
    <View style={styles.container}>
      {/* Main Balance Card */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Total Balance</Text>
        <Text style={styles.balanceAmount}>{formatCurrency(balance)}</Text>
        <View style={[styles.changeBadge, { backgroundColor: isPositive ? COLORS.incomeLight : COLORS.expenseLight }]}>
          <Ionicons
            name={isPositive ? 'trending-up' : 'trending-down'}
            size={14}
            color={isPositive ? COLORS.income : COLORS.expense}
          />
          <Text style={[styles.changeText, { color: isPositive ? COLORS.income : COLORS.expense }]}>
            {isPositive ? '+' : ''}{formatCurrency(Math.abs(changeAmount))} ({changePercent}%)
          </Text>
        </View>
      </View>

      {/* Income / Expense Row */}
      <View style={styles.statsRow}>
        {/* Income */}
        <View style={styles.statCard}>
          <View style={[styles.statIconWrap, { backgroundColor: COLORS.incomeLight }]}>
            <Ionicons name="arrow-up" size={16} color={COLORS.income} />
          </View>
          <View>
            <Text style={styles.statLabel}>Income</Text>
            <Text style={[styles.statAmount, { color: COLORS.income }]}>
              {formatCurrency(income)}
            </Text>
          </View>
        </View>

        {/* Expense */}
        <View style={styles.statCard}>
          <View style={[styles.statIconWrap, { backgroundColor: COLORS.expenseLight }]}>
            <Ionicons name="arrow-down" size={16} color={COLORS.expense} />
          </View>
          <View>
            <Text style={styles.statLabel}>Expenses</Text>
            <Text style={[styles.statAmount, { color: COLORS.expense }]}>
              {formatCurrency(expenses)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SIZES.padding,
    marginBottom: SIZES.paddingLg,
  },
  balanceCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingXl,
    alignItems: 'center',
    marginBottom: SIZES.paddingSm,
  },
  balanceLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  balanceAmount: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.hero,
    color: COLORS.textPrimary,
    letterSpacing: -1,
    marginBottom: 12,
  },
  changeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: SIZES.radiusFull,
    gap: 4,
  },
  changeText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SIZES.paddingSm,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.padding,
    gap: 10,
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  statAmount: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.base,
  },
});
