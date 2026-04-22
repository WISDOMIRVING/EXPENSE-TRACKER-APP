import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, CATEGORIES } from '../../src/constants/theme';
import { formatTransactionDate } from '../../src/utils/formatters';
import { useData } from '../../src/context/DataContext';

export default function TransactionItem({ transaction, onPress }) {
  const { formatCurrency } = useData();
  const category = CATEGORIES.find(c => c.id === transaction.category) || CATEGORIES[CATEGORIES.length - 1];
  const isIncome = transaction.type === 'income';

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(transaction)}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: category.bgColor }]}>
        <Ionicons name={category.icon} size={20} color={category.color} />
      </View>

      <View style={styles.details}>
        <Text style={styles.description} numberOfLines={1}>
          {transaction.description}
        </Text>
        <Text style={styles.categoryDate}>
          {category.name} · {formatTransactionDate(transaction.date)}
        </Text>
      </View>

      <Text style={[styles.amount, { color: isIncome ? COLORS.income : COLORS.expense }]}>
        {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: SIZES.padding,
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  details: {
    flex: 1,
    marginRight: 12,
  },
  description: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    marginBottom: 3,
  },
  categoryDate: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  amount: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.md,
  },
});
