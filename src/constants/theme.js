// Theme constants matching Figma design — DARK MODE
export const COLORS = {
  // Primary palette — Full Dark Mode
  primary: '#0A1128',          // Deep midnight navy - main bg
  primaryDark: '#060D1F',      // Darker bg variant
  primaryLight: '#111D42',     // Card/surface bg
  accent: '#007AFF',           // Electric blue - CTAs, active
  accentLight: '#3D9AFF',      // Lighter accent
  accentSoft: 'rgba(0, 122, 255, 0.15)',  // Muted accent bg

  // Semantic
  income: '#34C759',           // Bright green for income
  incomeLight: 'rgba(52, 199, 89, 0.15)',
  expense: '#FF3B30',          // Bright red for expenses
  expenseLight: 'rgba(255, 59, 48, 0.15)',
  warning: '#FF9F0A',          // Orange warning
  warningLight: 'rgba(255, 159, 10, 0.15)',

  // Neutrals — Dark Mode
  background: '#060D1F',       // Deepest dark bg
  card: '#111D42',             // Dark card bg
  cardLight: '#162050',        // Slightly lighter card
  surface: '#0E1A3A',          // Surface variant
  border: '#1A2B5C',           // Dark border
  divider: 'rgba(255, 255, 255, 0.08)',  // Subtle divider

  // Text — Dark Mode
  textPrimary: '#FFFFFF',      // White primary text
  textSecondary: '#8E99C2',    // Blue-gray secondary
  textMuted: '#5A6489',        // Muted text
  textLight: '#FFFFFF',
  textDim: '#4A5580',

  // Misc
  overlay: 'rgba(6, 13, 31, 0.7)',
  shadow: 'rgba(0, 0, 0, 0.3)',
  tabBarBg: '#0A1128',
  tabBarActive: '#007AFF',
  tabBarInactive: '#5A6489',

  // Gradient
  gradientStart: '#007AFF',
  gradientEnd: '#00C6FB',
};

export const FONTS = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

export const SIZES = {
  // Font sizes
  xs: 10,
  sm: 12,
  md: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  hero: 40,

  // Spacing
  paddingXs: 4,
  paddingSm: 8,
  paddingMd: 12,
  padding: 16,
  paddingLg: 20,
  paddingXl: 24,
  paddingXxl: 32,

  // Border radius
  radiusSm: 8,
  radius: 12,
  radiusMd: 16,
  radiusLg: 20,
  radiusXl: 24,
  radiusFull: 999,

  // Component heights
  buttonHeight: 54,
  inputHeight: 52,
  tabBarHeight: 72,
  headerHeight: 60,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 8,
  },
};

export const CATEGORIES = [
  { id: 'food', name: 'Food & Dining', icon: 'restaurant', color: '#FF6B6B', bgColor: 'rgba(255, 107, 107, 0.15)' },
  { id: 'transport', name: 'Transport', icon: 'car', color: '#007AFF', bgColor: 'rgba(0, 122, 255, 0.15)' },
  { id: 'shopping', name: 'Shopping', icon: 'cart', color: '#FF9F0A', bgColor: 'rgba(255, 159, 10, 0.15)' },
  { id: 'bills', name: 'Bills & Utilities', icon: 'flash', color: '#34C759', bgColor: 'rgba(52, 199, 89, 0.15)' },
  { id: 'entertainment', name: 'Entertainment', icon: 'game-controller', color: '#FF453A', bgColor: 'rgba(255, 69, 58, 0.15)' },
  { id: 'health', name: 'Health', icon: 'heart', color: '#FF2D55', bgColor: 'rgba(255, 45, 85, 0.15)' },
  { id: 'education', name: 'Education', icon: 'book', color: '#5E5CE6', bgColor: 'rgba(94, 92, 230, 0.15)' },
  { id: 'salary', name: 'Salary', icon: 'wallet', color: '#34C759', bgColor: 'rgba(52, 199, 89, 0.15)' },
  { id: 'freelance', name: 'Freelance', icon: 'laptop', color: '#AF52DE', bgColor: 'rgba(175, 82, 222, 0.15)' },
  { id: 'investment', name: 'Investment', icon: 'trending-up', color: '#007AFF', bgColor: 'rgba(0, 122, 255, 0.15)' },
  { id: 'gift', name: 'Gift', icon: 'gift', color: '#FF6B9D', bgColor: 'rgba(255, 107, 157, 0.15)' },
  { id: 'other', name: 'Other', icon: 'ellipsis-horizontal', color: '#8E99C2', bgColor: 'rgba(142, 153, 194, 0.15)' },
];
