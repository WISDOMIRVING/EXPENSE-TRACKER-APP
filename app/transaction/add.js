import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { format } from 'date-fns';
import { useData } from '../../src/context/DataContext';
import { COLORS, SIZES, CATEGORIES } from '../../src/constants/theme';

const EXPENSE_CATEGORIES = CATEGORIES.filter(c => !['salary', 'freelance', 'investment', 'gift'].includes(c.id));
const INCOME_CATEGORIES = CATEGORIES.filter(c => ['salary', 'freelance', 'investment', 'gift', 'other'].includes(c.id));

export default function AddTransactionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addTransaction, addRecurring, currency } = useData();
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('0');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [description, setDescription] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [frequency, setFrequency] = useState('monthly');

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleNumberPress = useCallback((num) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (num === '⌫') { setAmount(prev => prev.length <= 1 ? '0' : prev.slice(0, -1)); return; }
    if (num === '.') { if (amount.includes('.')) return; setAmount(prev => prev + '.'); return; }
    setAmount(prev => {
      if (prev === '0' && num !== '.') return num;
      const parts = prev.split('.');
      if (parts[1] && parts[1].length >= 2) return prev;
      if (prev.length >= 10) return prev;
      return prev + num;
    });
  }, [amount]);

  const handleSubmit = () => {
    const parsedAmount = parseFloat(amount);
    if (parsedAmount <= 0 || !selectedCategory) return;
    
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    const desc = description || categories.find(c => c.id === selectedCategory)?.name || 'Transaction';
    
    // Add current transaction
    addTransaction({
      type, 
      amount: parsedAmount, 
      category: selectedCategory,
      description: desc,
      date: format(new Date(), 'yyyy-MM-dd'),
    });

    // If recurring, add to recurring list
    if (isRecurring) {
      addRecurring({
        name: desc,
        amount: parsedAmount,
        category: selectedCategory,
        frequency: frequency,
        nextDate: format(new Date(), 'yyyy-MM-dd'), // Next occurrence logic simplified for demo
      });
    }

    router.replace('/transaction/success');
  };

  const displayAmount = () => {
    if (amount.includes('.')) { const parts = amount.split('.'); return `${parseInt(parts[0]).toLocaleString()}.${parts[1]}`; }
    return parseInt(amount).toLocaleString();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Transaction</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Type Toggle */}
      <View style={styles.typeToggle}>
        <TouchableOpacity style={[styles.typeBtn, type === 'expense' && styles.typeBtnActive]} onPress={() => { setType('expense'); setSelectedCategory(null); }}>
          <Text style={[styles.typeText, type === 'expense' && styles.typeTextActive]}>Expense</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.typeBtn, type === 'income' && styles.typeBtnActiveIncome]} onPress={() => { setType('income'); setSelectedCategory(null); }}>
          <Text style={[styles.typeText, type === 'income' && styles.typeTextActive]}>Income</Text>
        </TouchableOpacity>
      </View>

      {/* Amount */}
      <View style={styles.amountSection}>
        <Text style={styles.currencySymbol}>{currency === 'USD' ? '$' : currency === 'GBP' ? '£' : currency === 'EUR' ? '€' : '₦'}</Text>
        <Text style={styles.amountText}>{displayAmount()}</Text>
      </View>

      {/* Description */}
      <View style={styles.descriptionContainer}>
        <TextInput style={styles.descriptionInput} placeholder="Add a note (optional)" placeholderTextColor={COLORS.textMuted} value={description} onChangeText={setDescription} />
      </View>

      {/* Recurring Toggle */}
      <View style={styles.optionContainer}>
        <TouchableOpacity 
          style={[styles.recurringToggle, isRecurring && styles.recurringToggleActive]}
          onPress={() => setIsRecurring(!isRecurring)}
        >
          <Ionicons name={isRecurring ? 'repeat' : 'repeat-outline'} size={20} color={isRecurring ? COLORS.textLight : COLORS.textSecondary} />
          <Text style={[styles.recurringText, isRecurring && styles.recurringTextActive]}>
            Recurring
          </Text>
        </TouchableOpacity>

        {isRecurring && (
          <View style={styles.frequencyContainer}>
            {['weekly', 'monthly'].map((f) => (
              <TouchableOpacity 
                key={f}
                style={[styles.freqBtn, frequency === f && styles.freqBtnActive]}
                onPress={() => setFrequency(f)}
              >
                <Text style={[styles.freqText, frequency === f && styles.freqTextActive]}>
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
        {categories.map((cat) => (
          <TouchableOpacity key={cat.id} style={[styles.categoryItem, selectedCategory === cat.id && styles.categoryItemActive]}
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setSelectedCategory(cat.id); }}>
            <View style={[styles.categoryIcon, { backgroundColor: cat.bgColor }]}>
              <Ionicons name={cat.icon} size={18} color={cat.color} />
            </View>
            <Text style={[styles.categoryName, selectedCategory === cat.id && styles.categoryNameActive]} numberOfLines={1}>
              {cat.name.split(' ')[0]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Number Pad */}
      <View style={styles.numPadContainer}>
        {[['1','2','3'],['4','5','6'],['7','8','9'],['.','0','⌫']].map((row, ri) => (
          <View key={ri} style={styles.numPadRow}>
            {row.map((num) => (
              <TouchableOpacity key={num} style={styles.numPadBtn} onPress={() => handleNumberPress(num)} activeOpacity={0.6}>
                {num === '⌫' ? <Ionicons name="backspace-outline" size={24} color={COLORS.textPrimary} /> :
                  <Text style={styles.numPadText}>{num}</Text>}
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>

      <View style={[styles.submitContainer, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity
          style={[styles.submitBtn, { backgroundColor: parseFloat(amount) > 0 && selectedCategory ? (type === 'income' ? COLORS.income : COLORS.accent) : COLORS.border }]}
          onPress={handleSubmit} disabled={parseFloat(amount) <= 0 || !selectedCategory} activeOpacity={0.85}>
          <Text style={[styles.submitText, { color: parseFloat(amount) > 0 && selectedCategory ? COLORS.textLight : COLORS.textMuted }]}>
            Add {type === 'income' ? 'Income' : 'Expense'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: SIZES.padding, paddingVertical: 12 },
  closeBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.card, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.lg, color: COLORS.textPrimary },
  typeToggle: { flexDirection: 'row', marginHorizontal: SIZES.paddingXl, backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 4, marginBottom: SIZES.paddingLg },
  typeBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: SIZES.radiusSm },
  typeBtnActive: { backgroundColor: COLORS.accent },
  typeBtnActiveIncome: { backgroundColor: COLORS.income },
  typeText: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.md, color: COLORS.textSecondary },
  typeTextActive: { color: COLORS.textLight },
  amountSection: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start', paddingVertical: SIZES.padding },
  currencySymbol: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.xxl, color: COLORS.textSecondary, marginTop: 8, marginRight: 4 },
  amountText: { fontFamily: 'Inter_700Bold', fontSize: 52, color: COLORS.textPrimary, letterSpacing: -2 },
  descriptionContainer: { marginHorizontal: SIZES.paddingXl, marginBottom: SIZES.padding },
  descriptionInput: { fontFamily: 'Inter_400Regular', fontSize: SIZES.md, color: COLORS.textPrimary, backgroundColor: COLORS.card, borderRadius: SIZES.radius, paddingHorizontal: SIZES.padding, paddingVertical: 12, textAlign: 'center' },
  categoryScroll: { paddingHorizontal: SIZES.paddingLg, paddingBottom: SIZES.padding },
  categoryItem: { alignItems: 'center', marginRight: 14, paddingHorizontal: 8, paddingVertical: 8, borderRadius: SIZES.radius, borderWidth: 2, borderColor: 'transparent', minWidth: 68 },
  categoryItemActive: { borderColor: COLORS.accent, backgroundColor: COLORS.accentSoft },
  categoryIcon: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  categoryName: { fontFamily: 'Inter_500Medium', fontSize: SIZES.xs, color: COLORS.textSecondary },
  categoryNameActive: { color: COLORS.accent },
  optionContainer: { flexDirection: 'row', alignItems: 'center', marginHorizontal: SIZES.paddingXl, marginBottom: SIZES.paddingLg, justifyContent: 'space-between' },
  recurringToggle: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, paddingHorizontal: 12, paddingVertical: 8, borderRadius: SIZES.radiusFull },
  recurringToggleActive: { backgroundColor: COLORS.accent },
  recurringText: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.sm, color: COLORS.textSecondary, marginLeft: 6 },
  recurringTextActive: { color: COLORS.textLight },
  frequencyContainer: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: SIZES.radiusFull, padding: 2 },
  freqBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: SIZES.radiusFull },
  freqBtnActive: { backgroundColor: COLORS.accentSoft },
  freqText: { fontFamily: 'Inter_500Medium', fontSize: 12, color: COLORS.textSecondary },
  freqTextActive: { color: COLORS.accent, fontFamily: 'Inter_700Bold' },
  numPadContainer: { flex: 1, justifyContent: 'center', paddingHorizontal: SIZES.paddingXl },
  numPadRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 4 },
  numPadBtn: { width: 74, height: 54, borderRadius: SIZES.radius, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.card },
  numPadText: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.xxl, color: COLORS.textPrimary },
  submitContainer: { paddingHorizontal: SIZES.paddingXl, paddingTop: 8 },
  submitBtn: { height: SIZES.buttonHeight, borderRadius: SIZES.radiusMd, justifyContent: 'center', alignItems: 'center' },
  submitText: { fontFamily: 'Inter_700Bold', fontSize: SIZES.base },
});
