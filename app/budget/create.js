import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useData } from '../../src/context/DataContext';
import { COLORS, SIZES, CATEGORIES } from '../../src/constants/theme';

const BUDGET_CATEGORIES = CATEGORIES.filter(
  c => !['salary', 'freelance', 'investment', 'gift'].includes(c.id)
);

export default function CreateBudgetScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addBudget, budgets } = useData();

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [limit, setLimit] = useState('');

  // Filter out categories that already have budgets
  const existingCategoryIds = budgets.map(b => b.category);
  const availableCategories = BUDGET_CATEGORIES.filter(
    c => !existingCategoryIds.includes(c.id)
  );

  const handleCreate = () => {
    const parsedLimit = parseFloat(limit);
    if (!selectedCategory) {
      Alert.alert('Error', 'Please select a category');
      return;
    }
    if (isNaN(parsedLimit) || parsedLimit <= 0) {
      Alert.alert('Error', 'Please enter a valid budget amount');
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    addBudget({
      category: selectedCategory,
      limit: parsedLimit,
      period: 'monthly',
    });

    router.back();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Budget</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Amount Input */}
        <View style={styles.inputCard}>
          <Text style={styles.label}>Set Monthly Limit</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.currencyPrefix}>$</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="0.00"
              placeholderTextColor={COLORS.textMuted}
              value={limit}
              onChangeText={setLimit}
              keyboardType="decimal-pad"
              autoFocus
            />
          </View>
        </View>

        {/* Category Selection */}
        <Text style={styles.sectionTitle}>Select Category</Text>
        <View style={styles.categoryGrid}>
          {availableCategories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.categoryItem,
                selectedCategory === cat.id && styles.categoryItemActive,
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setSelectedCategory(cat.id);
              }}
            >
              <View style={[styles.categoryIcon, { backgroundColor: cat.bgColor }]}>
                <Ionicons name={cat.icon} size={22} color={cat.color} />
              </View>
              <Text
                style={[
                  styles.categoryName,
                  selectedCategory === cat.id && styles.categoryNameActive,
                ]}
                numberOfLines={1}
              >
                {cat.name.split(' ')[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {availableCategories.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>All categories already have budgets</Text>
          </View>
        )}
      </ScrollView>

      {/* Create Button */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity
          style={[
            styles.createBtn,
            {
              backgroundColor: selectedCategory && limit
                ? COLORS.accent
                : COLORS.card,
            },
          ]}
          onPress={handleCreate}
          disabled={!selectedCategory || !limit}
          activeOpacity={0.85}
        >
          <Text
            style={[
              styles.createBtnText,
              {
                color: selectedCategory && limit
                  ? COLORS.textLight
                  : COLORS.textMuted,
              },
            ]}
          >
            Create Budget
          </Text>
        </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: 12,
  },
  closeBtn: {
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
    color: COLORS.textPrimary,
  },
  content: {
    padding: SIZES.padding,
  },
  inputCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingLg,
    marginBottom: 24,
    alignItems: 'center',
  },
  label: {
    fontFamily: 'Inter_500Medium',
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currencyPrefix: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 28,
    color: COLORS.textMuted,
    marginRight: 6,
  },
  amountInput: {
    fontFamily: 'Inter_700Bold',
    fontSize: 48,
    color: COLORS.textPrimary,
    minWidth: 100,
  },
  sectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.lg,
    color: COLORS.textPrimary,
    marginBottom: 16,
    paddingLeft: 8,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryItem: {
    width: '30%',
    alignItems: 'center',
    padding: 12,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.card,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  categoryItemActive: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accentSoft,
  },
  categoryIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontFamily: 'Inter_500Medium',
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
  },
  categoryNameActive: {
    color: COLORS.accent,
  },
  emptyState: {
    padding: SIZES.paddingXxl,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
  },
  footer: {
    paddingHorizontal: SIZES.paddingXl,
  },
  createBtn: {
    height: SIZES.buttonHeight,
    borderRadius: SIZES.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createBtnText: {
    fontFamily: 'Inter_700Bold',
    fontSize: SIZES.base,
  },
});
