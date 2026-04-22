import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useData } from '../src/context/DataContext';
import { COLORS, SIZES, SHADOWS, CATEGORIES } from '../src/constants/theme';
import { formatCurrency, formatDate } from '../src/utils/formatters';

export default function ManageChargesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { recurring, deleteRecurring, toggleRecurring } = useData();

  const totalMonthly = recurring
    .filter(r => r.active)
    .reduce((sum, r) => sum + r.amount, 0);

  const handleDelete = (item) => {
    Alert.alert(
      'Delete Recurring',
      `Remove "${item.name}" from recurring charges?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteRecurring(item.id),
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
        <Text style={styles.headerTitle}>Manage Charges</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Monthly Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Monthly Recurring</Text>
          <Text style={styles.summaryAmount}>{formatCurrency(totalMonthly)}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {recurring.filter(r => r.active).length} active subscriptions
            </Text>
          </View>
        </View>

        {/* List Title */}
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionTitle}>Active Subscriptions</Text>
        </View>

        {/* Recurring Items */}
        <View style={styles.listContainer}>
          {recurring.map((item, index) => {
            const cat = CATEGORIES.find(c => c.id === item.category) || CATEGORIES[CATEGORIES.length - 1];

            return (
              <View key={item.id}>
                <View style={styles.chargeItem}>
                  <View style={[styles.chargeIcon, { backgroundColor: cat.bgColor }]}>
                    <Ionicons name={cat.icon} size={20} color={cat.color} />
                  </View>
                  <View style={styles.chargeInfo}>
                    <Text style={styles.chargeName}>{item.name}</Text>
                    <View style={styles.chargeMetaRow}>
                      <View style={[styles.frequencyBadge, { backgroundColor: COLORS.accentSoft }]}>
                        <Text style={styles.frequencyText}>{item.frequency}</Text>
                      </View>
                      <Text style={styles.nextDate}>
                        Next: {formatDate(item.nextDate)}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.chargeRight}>
                    <Text style={styles.chargeAmount}>{formatCurrency(item.amount)}</Text>
                    <View style={styles.chargeActions}>
                      <TouchableOpacity
                        style={[
                          styles.toggleBtn,
                          { backgroundColor: item.active ? COLORS.incomeLight : COLORS.divider },
                        ]}
                        onPress={() => toggleRecurring(item.id)}
                      >
                        <View
                          style={[
                            styles.toggleDot,
                            {
                              backgroundColor: item.active ? COLORS.income : COLORS.textMuted,
                              alignSelf: item.active ? 'flex-end' : 'flex-start',
                            },
                          ]}
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.deleteBtn}
                        onPress={() => handleDelete(item)}
                      >
                        <Ionicons name="trash-outline" size={16} color={COLORS.expense} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                {index < recurring.length - 1 && <View style={styles.divider} />}
              </View>
            );
          })}
        </View>

        {recurring.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="repeat-outline" size={48} color={COLORS.textMuted} />
            <Text style={styles.emptyTitle}>No recurring charges</Text>
            <Text style={styles.emptySubtitle}>Add subscriptions and bills to track</Text>
          </View>
        )}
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
  headerTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.lg,
    color: COLORS.textLight,
  },
  summaryCard: {
    marginHorizontal: SIZES.padding,
    marginTop: SIZES.paddingLg,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingXl,
    alignItems: 'center',
    marginBottom: SIZES.paddingLg,
  },
  summaryLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  summaryAmount: {
    fontFamily: 'Inter_700Bold',
    fontSize: 36,
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: SIZES.radiusFull,
  },
  badgeText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.xs,
    color: COLORS.accent,
  },
  sectionTitleRow: {
    paddingHorizontal: SIZES.paddingXl,
    marginBottom: SIZES.padding,
  },
  sectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.lg,
    color: COLORS.textPrimary,
  },
  listContainer: {
    backgroundColor: COLORS.card,
    marginHorizontal: SIZES.padding,
    borderRadius: SIZES.radiusLg,
    overflow: 'hidden',
  },
  chargeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.padding,
  },
  chargeIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  chargeInfo: {
    flex: 1,
  },
  chargeName: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  chargeMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  frequencyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginRight: 8,
  },
  frequencyText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    color: COLORS.accent,
    textTransform: 'uppercase',
  },
  nextDate: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
  },
  chargeRight: {
    alignItems: 'flex-end',
  },
  chargeAmount: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  chargeActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  toggleBtn: {
    width: 36,
    height: 20,
    borderRadius: 10,
    padding: 2,
    justifyContent: 'center',
  },
  toggleDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  deleteBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: COLORS.expenseLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginHorizontal: SIZES.padding,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: SIZES.lg,
    color: COLORS.textPrimary,
    marginTop: SIZES.padding,
  },
  emptySubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
});
