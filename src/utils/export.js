import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { format } from 'date-fns';

/**
 * Converts transaction data to a CSV string.
 * @param {Array} transactions
 */
const convertToCSV = (transactions) => {
  const headers = ['ID', 'Type', 'Amount', 'Category', 'Description', 'Date', 'CreatedAt'];
  const rows = transactions.map(t => [
    t.id,
    t.type,
    t.amount.toFixed(2),
    t.category,
    `"${t.description.replace(/"/g, '""')}"`, // Escape quotes
    t.date,
    t.createdAt
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(r => r.join(','))
  ].join('\n');

  return csvContent;
};

/**
 * Exports transaction data as a CSV file to the device.
 * @param {Array} transactions
 */
export const exportTransactionsToCSV = async (transactions) => {
  try {
    if (!transactions || transactions.length === 0) {
      throw new Error('No transactions to export');
    }

    const csvData = convertToCSV(transactions);
    const fileName = `Sovereign_Ledger_Export_${format(new Date(), 'yyyyMMdd_HHmmss')}.csv`;
    const filePath = `${FileSystem.documentDirectory}${fileName}`;

    // Write file locally
    await FileSystem.writeAsStringAsync(filePath, csvData, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    // Check if sharing is available
    if (!(await Sharing.isAvailableAsync())) {
      alert('Sharing is not available on this device');
      return;
    }

    // Share the file
    await Sharing.shareAsync(filePath, {
      mimeType: 'text/csv',
      dialogTitle: 'Export Transactions',
      UTI: 'public.comma-separated-values-text',
    });

    return true;
  } catch (error) {
    console.error('Export Error:', error);
    alert(`Export failed: ${error.message}`);
    return false;
  }
};
