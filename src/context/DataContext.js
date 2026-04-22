import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import { saveData, loadData, STORAGE_KEYS } from '../utils/storage';
import { getSeedTransactions, getSeedBudgets, getSeedRecurring } from '../data/seedData';
import { generateId, formatCurrency as baseFormatCurrency } from '../utils/formatters';

// Initial state
const initialState = {
  transactions: [],
  budgets: [],
  recurring: [],
  isVerified: false,
  isLoaded: false,
  currency: 'USD',
};

// Action types
const ACTIONS = {
  SET_DATA: 'SET_DATA',
  ADD_TRANSACTION: 'ADD_TRANSACTION',
  DELETE_TRANSACTION: 'DELETE_TRANSACTION',
  ADD_BUDGET: 'ADD_BUDGET',
  UPDATE_BUDGET: 'UPDATE_BUDGET',
  DELETE_BUDGET: 'DELETE_BUDGET',
  ADD_RECURRING: 'ADD_RECURRING',
  DELETE_RECURRING: 'DELETE_RECURRING',
  TOGGLE_RECURRING: 'TOGGLE_RECURRING',
  SET_VERIFIED: 'SET_VERIFIED',
  SET_CURRENCY: 'SET_CURRENCY',
  RESET_ALL: 'RESET_ALL',
};

// Reducer
function dataReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_DATA:
      return { ...state, ...action.payload, isLoaded: true };

    case ACTIONS.ADD_TRANSACTION:
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case ACTIONS.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };

    case ACTIONS.ADD_BUDGET:
      return {
        ...state,
        budgets: [...state.budgets, action.payload],
      };

    case ACTIONS.UPDATE_BUDGET:
      return {
        ...state,
        budgets: state.budgets.map(b =>
          b.id === action.payload.id ? { ...b, ...action.payload } : b
        ),
      };

    case ACTIONS.DELETE_BUDGET:
      return {
        ...state,
        budgets: state.budgets.filter(b => b.id !== action.payload),
      };

    case ACTIONS.ADD_RECURRING:
      return {
        ...state,
        recurring: [...state.recurring, action.payload],
      };

    case ACTIONS.DELETE_RECURRING:
      return {
        ...state,
        recurring: state.recurring.filter(r => r.id !== action.payload),
      };

    case ACTIONS.TOGGLE_RECURRING:
      return {
        ...state,
        recurring: state.recurring.map(r =>
          r.id === action.payload ? { ...r, active: !r.active } : r
        ),
      };

    case ACTIONS.SET_VERIFIED:
      return { ...state, isVerified: action.payload };

    case ACTIONS.SET_CURRENCY:
      return { ...state, currency: action.payload };

    case ACTIONS.RESET_ALL:
      return { ...initialState, isLoaded: true };

    default:
      return state;
  }
}

// Context
const DataContext = createContext(null);

// Provider
export function DataProvider({ children }) {
  const [state, dispatch] = useReducer(dataReducer, initialState);

  // Load data on mount
  useEffect(() => {
    async function loadAllData() {
      const [transactions, budgets, recurring, verified, dataVersion] = await Promise.all([
        loadData(STORAGE_KEYS.TRANSACTIONS),
        loadData(STORAGE_KEYS.BUDGETS),
        loadData(STORAGE_KEYS.RECURRING),
        loadData(STORAGE_KEYS.VERIFIED),
        loadData('DATA_VERSION'),
      ]);

      const CURRENT_VERSION = '2.0'; // Updated to 2.0 to trigger new seed data

      // If no data exists OR it's an old version, seed with new sample data
      if (!transactions || transactions.length === 0 || dataVersion !== CURRENT_VERSION) {
        const seedTransactions = getSeedTransactions();
        const seedBudgets = getSeedBudgets();
        const seedRecurring = getSeedRecurring();

        await Promise.all([
          saveData(STORAGE_KEYS.TRANSACTIONS, seedTransactions),
          saveData(STORAGE_KEYS.BUDGETS, seedBudgets),
          saveData(STORAGE_KEYS.RECURRING, seedRecurring),
          saveData('DATA_VERSION', CURRENT_VERSION),
        ]);

        dispatch({
          type: ACTIONS.SET_DATA,
          payload: {
            transactions: seedTransactions,
            budgets: seedBudgets,
            recurring: seedRecurring,
            isVerified: false,
          },
        });
      } else {
        dispatch({
          type: ACTIONS.SET_DATA,
          payload: {
            transactions: transactions || [],
            budgets: budgets || [],
            recurring: recurring || [],
            isVerified: verified || false,
          },
        });
      }
    }

    loadAllData();
  }, []);

  // Persist data whenever state changes (after initial load)
  useEffect(() => {
    if (state.isLoaded) {
      saveData(STORAGE_KEYS.TRANSACTIONS, state.transactions);
      saveData(STORAGE_KEYS.BUDGETS, state.budgets);
      saveData(STORAGE_KEYS.RECURRING, state.recurring);
      saveData(STORAGE_KEYS.VERIFIED, state.isVerified);
    }
  }, [state.transactions, state.budgets, state.recurring, state.isVerified, state.isLoaded]);

  // Action creators
  const addTransaction = (transaction) => {
    const newTx = {
      ...transaction,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: ACTIONS.ADD_TRANSACTION, payload: newTx });
    return newTx;
  };

  const deleteTransaction = (id) => {
    dispatch({ type: ACTIONS.DELETE_TRANSACTION, payload: id });
  };

  const addBudget = (budget) => {
    const newBudget = {
      ...budget,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: ACTIONS.ADD_BUDGET, payload: newBudget });
    return newBudget;
  };

  const updateBudget = (budget) => {
    dispatch({ type: ACTIONS.UPDATE_BUDGET, payload: budget });
  };

  const deleteBudget = (id) => {
    dispatch({ type: ACTIONS.DELETE_BUDGET, payload: id });
  };

  const addRecurring = (item) => {
    const newItem = {
      ...item,
      id: generateId(),
      active: true,
    };
    dispatch({ type: ACTIONS.ADD_RECURRING, payload: newItem });
    return newItem;
  };

  const deleteRecurring = (id) => {
    dispatch({ type: ACTIONS.DELETE_RECURRING, payload: id });
  };

  const toggleRecurring = (id) => {
    dispatch({ type: ACTIONS.TOGGLE_RECURRING, payload: id });
  };

  const setVerified = (value) => {
    dispatch({ type: ACTIONS.SET_VERIFIED, payload: value });
  };

  const setCurrency = (value) => {
    dispatch({ type: ACTIONS.SET_CURRENCY, payload: value });
  };

  const resetAll = async () => {
    const seedTransactions = getSeedTransactions();
    const seedBudgets = getSeedBudgets();
    const seedRecurring = getSeedRecurring();

    await Promise.all([
      saveData(STORAGE_KEYS.TRANSACTIONS, seedTransactions),
      saveData(STORAGE_KEYS.BUDGETS, seedBudgets),
      saveData(STORAGE_KEYS.RECURRING, seedRecurring),
      saveData(STORAGE_KEYS.VERIFIED, false),
    ]);

    dispatch({
      type: ACTIONS.SET_DATA,
      payload: {
        transactions: seedTransactions,
        budgets: seedBudgets,
        recurring: seedRecurring,
        isVerified: false,
      },
    });
  };

  // Computed values
  const totalIncome = state.transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = state.transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const formatCurrency = (amount) => baseFormatCurrency(amount, state.currency);

  const value = {
    ...state,
    totalIncome,
    totalExpenses,
    balance,
    formatCurrency,
    addTransaction,
    deleteTransaction,
    addBudget,
    updateBudget,
    deleteBudget,
    addRecurring,
    deleteRecurring,
    toggleRecurring,
    setVerified,
    setCurrency,
    resetAll,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

// Hook
export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

export default DataContext;
