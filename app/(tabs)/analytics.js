import React, { useState, useMemo } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { BarChart } from 'react-native-chart-kit';
import { useData } from '../../src/context/DataContext';
import { COLORS, SIZES, CATEGORIES } from '../../src/constants/theme';
import { formatCurrency, calcPercentage } from '../../src/utils/formatters';

const screenWidth = Dimensions.get('window').width;
const PERIODS = ['Daily', 'Weekly', 'Monthly'];

export default function AnalyticsScreen() {
  const insets = useSafeAreaInsets();
  const { transactions } = useData();
  const [selectedPeriod, setSelectedPeriod] = useState('Weekly');

  const categorySpending = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const totalSpent = expenses.reduce((sum, t) => sum + t.amount, 0);
    const byCategory = {};
    expenses.forEach(t => {
      if (!byCategory[t.category]) byCategory[t.category] = 0;
      byCategory[t.category] += t.amount;
    });
    return Object.entries(byCategory)
      .map(([catId, amount]) => {
        const cat = CATEGORIES.find(c => c.id === catId) || CATEGORIES[CATEGORIES.length - 1];
        return { ...cat, spent: amount, percentage: calcPercentage(amount, totalSpent) };
      })
      .sort((a, b) => b.spent - a.spent);
  }, [transactions]);

  const totalSpent = categorySpending.reduce((sum, c) => sum + c.spent, 0);

  const barData = {
    labels: categorySpending.slice(0, 6).map(c => c.name.split(' ')[0].substring(0, 4)),
    datasets: [{ data: categorySpending.slice(0, 6).map(c => c.spent) }],
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.headerTitle}>Financial Insights</Text>
        <Text style={styles.headerSubtitle}>Track your spending patterns</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: SIZES.tabBarHeight + 40 }} showsVerticalScrollIndicator={false}>
        {/* Period Filter */}
        <View style={styles.periodContainer}>
          {PERIODS.map((period) => (
            <TouchableOpacity
              key={period}
              style={[styles.periodBtn, selectedPeriod === period && styles.periodBtnActive]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={[styles.periodText, selectedPeriod === period && styles.periodTextActive]}>
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Total Spent */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total Spending</Text>
          <Text style={styles.totalAmount}>{formatCurrency(totalSpent)}</Text>
          <View style={styles.totalBadge}>
            <Ionicons name="trending-up" size={14} color={COLORS.expense} />
            <Text style={styles.totalBadgeText}>12% from last period</Text>
          </View>
        </View>

        {/* Bar Chart */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Category Breakdown</Text>
          {categorySpending.length > 0 ? (
            <BarChart
              data={barData}
              width={screenWidth - 72}
              height={200}
              chartConfig={{
                backgroundColor: COLORS.card,
                backgroundGradientFrom: COLORS.card,
                backgroundGradientTo: COLORS.card,
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
                labelColor: () => COLORS.textSecondary,
                barPercentage: 0.6,
                propsForBackgroundLines: { stroke: COLORS.divider },
              }}
              style={styles.barChart}
              withInnerLines={true}
              fromZero
            />
          ) : (
            <View style={styles.emptyChart}>
              <Text style={styles.emptyText}>No spending data yet</Text>
            </View>
          )}
        </View>

        {/* Category Breakdown */}
        <View style={styles.breakdownCard}>
          <Text style={styles.breakdownTitle}>Spending Allocation</Text>
          {categorySpending.map((cat) => (
            <View key={cat.id} style={styles.breakdownItem}>
              <View style={[styles.catIcon, { backgroundColor: cat.bgColor }]}>
                <Ionicons name={cat.icon} size={18} color={cat.color} />
              </View>
              <View style={styles.catInfo}>
                <View style={styles.catHeader}>
                  <Text style={styles.catName}>{cat.name}</Text>
                  <Text style={styles.catAmount}>{formatCurrency(cat.spent)}</Text>
                </View>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBg}>
                    <View style={[styles.progressFill, { width: `${cat.percentage}%`, backgroundColor: cat.color }]} />
                  </View>
                  <Text style={styles.catPercentage}>{cat.percentage}%</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.paddingXl,
    paddingBottom: SIZES.paddingXl,
  },
  headerTitle: { fontFamily: 'Inter_700Bold', fontSize: SIZES.xxl, color: COLORS.textLight },
  headerSubtitle: { fontFamily: 'Inter_400Regular', fontSize: SIZES.md, color: COLORS.textSecondary, marginTop: 4 },
  periodContainer: {
    flexDirection: 'row',
    marginHorizontal: SIZES.padding,
    marginTop: SIZES.paddingLg,
    marginBottom: SIZES.padding,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: 4,
  },
  periodBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: SIZES.radiusSm },
  periodBtnActive: { backgroundColor: COLORS.accent },
  periodText: { fontFamily: 'Inter_500Medium', fontSize: SIZES.md, color: COLORS.textSecondary },
  periodTextActive: { color: COLORS.textLight },
  totalCard: {
    marginHorizontal: SIZES.padding,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingXl,
    marginBottom: SIZES.padding,
    alignItems: 'center',
  },
  totalLabel: { fontFamily: 'Inter_500Medium', fontSize: SIZES.md, color: COLORS.textSecondary, marginBottom: 4 },
  totalAmount: { fontFamily: 'Inter_700Bold', fontSize: SIZES.xxxl, color: COLORS.textPrimary, marginBottom: 8 },
  totalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.expenseLight,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: SIZES.radiusFull,
  },
  totalBadgeText: { fontFamily: 'Inter_500Medium', fontSize: SIZES.xs, color: COLORS.expense, marginLeft: 4 },
  chartCard: {
    marginHorizontal: SIZES.padding,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingLg,
    marginBottom: SIZES.padding,
  },
  chartTitle: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.base, color: COLORS.textPrimary, marginBottom: SIZES.padding },
  barChart: { borderRadius: SIZES.radiusMd, marginLeft: -16 },
  emptyChart: { height: 180, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontFamily: 'Inter_400Regular', fontSize: SIZES.md, color: COLORS.textSecondary },
  breakdownCard: {
    marginHorizontal: SIZES.padding,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingLg,
  },
  breakdownTitle: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.base, color: COLORS.textPrimary, marginBottom: SIZES.padding },
  breakdownItem: { flexDirection: 'row', alignItems: 'center', marginBottom: SIZES.padding },
  catIcon: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  catInfo: { flex: 1 },
  catHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  catName: { fontFamily: 'Inter_500Medium', fontSize: SIZES.md, color: COLORS.textPrimary },
  catAmount: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.md, color: COLORS.textPrimary },
  progressContainer: { flexDirection: 'row', alignItems: 'center' },
  progressBg: { flex: 1, height: 6, backgroundColor: COLORS.divider, borderRadius: 3, marginRight: 10, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  catPercentage: { fontFamily: 'Inter_500Medium', fontSize: SIZES.xs, color: COLORS.textSecondary, width: 36, textAlign: 'right' },
});
