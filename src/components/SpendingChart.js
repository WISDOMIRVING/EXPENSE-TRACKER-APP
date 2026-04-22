import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { COLORS, SIZES } from '../../src/constants/theme';
import { subDays, format, parseISO, isSameDay } from 'date-fns';

const screenWidth = Dimensions.get('window').width;

export default function SpendingChart({ transactions }) {
  const today = new Date();
  const labels = [];
  const data = [];

  for (let i = 6; i >= 0; i--) {
    const day = subDays(today, i);
    labels.push(format(day, 'EEE'));
    const dayExpenses = transactions
      .filter(t => t.type === 'expense')
      .filter(t => {
        const txDate = typeof t.date === 'string' ? parseISO(t.date) : t.date;
        return isSameDay(txDate, day);
      })
      .reduce((sum, t) => sum + t.amount, 0);
    data.push(dayExpenses);
  }

  const hasData = data.some(d => d > 0);
  const chartData = hasData ? data : [50, 120, 80, 200, 150, 90, 180];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Spending Trend</Text>
        <View style={styles.periodBadge}>
          <Text style={styles.periodText}>Last 7 days</Text>
        </View>
      </View>
      <LineChart
        data={{
          labels: labels,
          datasets: [{ data: chartData, strokeWidth: 3 }],
        }}
        width={screenWidth - 64}
        height={180}
        chartConfig={{
          backgroundColor: COLORS.card,
          backgroundGradientFrom: COLORS.card,
          backgroundGradientTo: COLORS.card,
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
          labelColor: () => COLORS.textSecondary,
          propsForDots: {
            r: '5',
            strokeWidth: '2',
            stroke: COLORS.accent,
            fill: COLORS.card,
          },
          propsForBackgroundLines: {
            stroke: COLORS.divider,
            strokeDasharray: '',
          },
          fillShadowGradientFrom: COLORS.accent,
          fillShadowGradientFromOpacity: 0.25,
          fillShadowGradientTo: COLORS.accent,
          fillShadowGradientToOpacity: 0,
        }}
        bezier
        style={styles.chart}
        withHorizontalLabels={true}
        withVerticalLabels={true}
        withInnerLines={true}
        withOuterLines={false}
        fromZero
        segments={4}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SIZES.padding,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingLg,
    marginBottom: SIZES.paddingLg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.base,
    color: COLORS.textPrimary,
  },
  periodBadge: {
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: SIZES.radiusFull,
  },
  periodText: {
    fontFamily: 'Inter_500Medium',
    fontSize: SIZES.xs,
    color: COLORS.accent,
  },
  chart: {
    borderRadius: SIZES.radiusMd,
    marginLeft: -16,
  },
});
