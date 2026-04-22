import { subDays, format } from 'date-fns';

const today = new Date();

/**
 * Generate sample transactions for a rich demo experience.
 * Tailored to match Figma's "Sovereign Ledger" balance of ~$42,560.40
 */
export function getSeedTransactions() {
  return [
    // Today
    {
      id: 'txn_001',
      type: 'expense',
      amount: 45.50,
      category: 'food',
      description: 'Luckys Market',
      date: format(today, 'yyyy-MM-dd'),
      createdAt: today.toISOString(),
    },
    {
      id: 'txn_002',
      type: 'expense',
      amount: 12.99,
      category: 'transport',
      description: 'Uber Ride',
      date: format(today, 'yyyy-MM-dd'),
      createdAt: today.toISOString(),
    },
    // High Income to match $42k balance
    {
      id: 'txn_income_main',
      type: 'income',
      amount: 45000.00,
      category: 'salary',
      description: 'Quarterly Bonus',
      date: format(subDays(today, 5), 'yyyy-MM-dd'),
      createdAt: subDays(today, 5).toISOString(),
    },
    // Yesterday
    {
      id: 'txn_003',
      type: 'income',
      amount: 4200.00,
      category: 'salary',
      description: 'Monthly Salary',
      date: format(subDays(today, 1), 'yyyy-MM-dd'),
      createdAt: subDays(today, 1).toISOString(),
    },
    {
      id: 'txn_004',
      type: 'expense',
      amount: 289.99,
      category: 'shopping',
      description: 'Apple Store',
      date: format(subDays(today, 1), 'yyyy-MM-dd'),
      createdAt: subDays(today, 1).toISOString(),
    },
    // 2 days ago
    {
      id: 'txn_005',
      type: 'expense',
      amount: 120.00,
      category: 'bills',
      description: 'FPL Electric',
      date: format(subDays(today, 2), 'yyyy-MM-dd'),
      createdAt: subDays(today, 2).toISOString(),
    },
    {
      id: 'txn_006',
      type: 'expense',
      amount: 35.00,
      category: 'entertainment',
      description: 'Netflix & Chill',
      date: format(subDays(today, 2), 'yyyy-MM-dd'),
      createdAt: subDays(today, 2).toISOString(),
    },
    // 3 days ago
    {
      id: 'txn_007',
      type: 'expense',
      amount: 62.30,
      category: 'food',
      description: 'Whole Foods',
      date: format(subDays(today, 3), 'yyyy-MM-dd'),
      createdAt: subDays(today, 3).toISOString(),
    },
    {
      id: 'txn_008',
      type: 'income',
      amount: 1850.00,
      category: 'freelance',
      description: 'Web Design Project',
      date: format(subDays(today, 3), 'yyyy-MM-dd'),
      createdAt: subDays(today, 3).toISOString(),
    },
    // 4 days ago
    {
      id: 'txn_009',
      type: 'expense',
      amount: 28.50,
      category: 'transport',
      description: 'Shell Gas',
      date: format(subDays(today, 4), 'yyyy-MM-dd'),
      createdAt: subDays(today, 4).toISOString(),
    },
    {
      id: 'txn_010',
      type: 'expense',
      amount: 55.00,
      category: 'health',
      description: 'CrossFit Gym',
      date: format(subDays(today, 4), 'yyyy-MM-dd'),
      createdAt: subDays(today, 4).toISOString(),
    },
    // 5 days ago
    {
      id: 'txn_011',
      type: 'expense',
      amount: 1199.99,
      category: 'shopping',
      description: 'MacBook Pro M3',
      date: format(subDays(today, 5), 'yyyy-MM-dd'),
      createdAt: subDays(today, 5).toISOString(),
    },
    {
      id: 'txn_012',
      type: 'income',
      amount: 320.00,
      category: 'investment',
      description: 'Tesla Dividends',
      date: format(subDays(today, 5), 'yyyy-MM-dd'),
      createdAt: subDays(today, 5).toISOString(),
    },
    // Expenses to bring balance to ~$42,560.40
    // Current rough sum: 45k + 4.2k + 1.8k + 0.3k = 51.3k
    // Need expenses of about 8.7k
    {
      id: 'txn_offset_1',
      type: 'expense',
      amount: 5400.00,
      category: 'bills',
      description: 'Mortgage Payment',
      date: format(subDays(today, 10), 'yyyy-MM-dd'),
      createdAt: subDays(today, 10).toISOString(),
    },
    {
      id: 'txn_offset_2',
      type: 'expense',
      amount: 1200.00,
      category: 'other',
      description: 'Professional Services',
      date: format(subDays(today, 15), 'yyyy-MM-dd'),
      createdAt: subDays(today, 15).toISOString(),
    },
  ];
}

/**
 * Generate sample budgets.
 */
export function getSeedBudgets() {
  return [
    {
      id: 'bud_001',
      category: 'food',
      limit: 1500,
      period: 'monthly',
      createdAt: subDays(today, 30).toISOString(),
    },
    {
      id: 'bud_002',
      category: 'transport',
      limit: 500,
      period: 'monthly',
      createdAt: subDays(today, 30).toISOString(),
    },
    {
      id: 'bud_003',
      category: 'shopping',
      limit: 2000,
      period: 'monthly',
      createdAt: subDays(today, 30).toISOString(),
    },
    {
      id: 'bud_004',
      category: 'entertainment',
      limit: 300,
      period: 'monthly',
      createdAt: subDays(today, 30).toISOString(),
    },
    {
      id: 'bud_005',
      category: 'bills',
      limit: 6000,
      period: 'monthly',
      createdAt: subDays(today, 30).toISOString(),
    },
  ];
}

/**
 * Generate sample recurring charges.
 */
export function getSeedRecurring() {
  return [
    {
      id: 'rec_001',
      name: 'Netflix Premium',
      amount: 19.99,
      category: 'entertainment',
      frequency: 'monthly',
      nextDate: format(subDays(today, -5), 'yyyy-MM-dd'),
      active: true,
    },
    {
      id: 'rec_002',
      name: 'Spotify Family',
      amount: 16.99,
      category: 'entertainment',
      frequency: 'monthly',
      nextDate: format(subDays(today, -12), 'yyyy-MM-dd'),
      active: true,
    },
    {
      id: 'rec_003',
      name: 'Equinox Gym',
      amount: 220.00,
      category: 'health',
      frequency: 'monthly',
      nextDate: format(subDays(today, -1), 'yyyy-MM-dd'),
      active: true,
    },
    {
      id: 'rec_004',
      name: 'iCloud 2TB',
      amount: 9.99,
      category: 'bills',
      frequency: 'monthly',
      nextDate: format(subDays(today, -20), 'yyyy-MM-dd'),
      active: true,
    },
    {
      id: 'rec_005',
      name: 'Geico Insurance',
      amount: 180.00,
      category: 'bills',
      frequency: 'monthly',
      nextDate: format(subDays(today, -15), 'yyyy-MM-dd'),
      active: true,
    },
  ];
}
