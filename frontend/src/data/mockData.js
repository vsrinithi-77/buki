export const INITIAL_MAPPINGS = [
  {
    id: 'map-1',
    bukiCategory: 'Software & Subscriptions',
    sageCode: '6240-00',
    sageName: 'SaaS & Cloud Infrastructure',
    taxMapping: 'VAT-20 (Standard)',
    status: 'mapped',
  },
  {
    id: 'map-2',
    bukiCategory: 'Airfare & Rail Travel',
    sageCode: '6410-00',
    sageName: 'Travel & Lodging Expense',
    taxMapping: 'ZERO-RATED (0%)',
    status: 'mapped',
  },
  {
    id: 'map-3',
    bukiCategory: 'Client Dining & Events',
    sageCode: '6520-00',
    sageName: 'Client Meals & Entertainment',
    taxMapping: 'US-CA-SALES (8.25%)',
    status: 'mapped',
  },
  {
    id: 'map-4',
    bukiCategory: 'External Legal Counsel',
    sageCode: '',
    sageName: 'Not assigned',
    taxMapping: '',
    status: 'unmapped',
  },
  {
    id: 'map-5',
    bukiCategory: 'Paid Search & Ads',
    sageCode: '',
    sageName: 'Not assigned',
    taxMapping: '',
    status: 'unmapped',
  },
];

export const INITIAL_LOGS = [
  {
    id: 'log-1',
    timestamp: '08:34:12',
    batchId: 'EXP-2026-1184',
    vendor: 'AWS Europe',
    direction: 'Buki → Sage',
    status: 'failed',
    httpCode: 'HTTP 422',
    errorTitle: 'Tax code mismatch',
    errorDetail:
      "Sage Intacct rejected line #1: Buki tax code 'VAT-20-UK' is not mapped to active tax schedule 'US-CA-SALES' in entity US-CORP-01.",
  },
  {
    id: 'log-2',
    timestamp: '08:31:05',
    batchId: 'EXP-2026-1183',
    vendor: 'Delta Corporate',
    direction: 'Buki → Sage',
    status: 'success',
    httpCode: '',
    errorTitle: '',
    errorDetail: '',
  },
  {
    id: 'log-3',
    timestamp: '08:15:40',
    batchId: 'COA-SYNC-092',
    vendor: 'Ledger Refresh',
    direction: 'Sage → Buki',
    status: 'warning',
    httpCode: 'SYNC WARN',
    errorTitle: '2 unmapped Buki categories detected',
    errorDetail:
      'New Sage ledger accounts 6310-00 and 6750-00 were imported, but 2 Buki categories remain unmapped.',
  },
  {
    id: 'log-4',
    timestamp: '07:45:00',
    batchId: 'EXP-2026-1182',
    vendor: 'Figma Enterprise',
    direction: 'Buki → Sage',
    status: 'failed',
    httpCode: 'HTTP 409',
    errorTitle: 'Accounting period closed',
    errorDetail:
      'Posting date 2026-10-31 falls in a closed accounting period. Re-open period or override posting date to 2026-11-01.',
  },
  {
    id: 'log-5',
    timestamp: '07:00:02',
    batchId: 'BATCH-HOURLY-0700',
    vendor: '42 documents',
    direction: 'Buki → Sage',
    status: 'success',
    httpCode: '',
    errorTitle: '',
    errorDetail: '',
  },
];

export const SAGE_ACCOUNTS = [
  ['6240-00', 'SaaS & Cloud Infrastructure'],
  ['6410-00', 'Travel & Lodging Expense'],
  ['6520-00', 'Client Meals & Entertainment'],
  ['6750-00', 'Professional & Legal Fees'],
  ['6310-00', 'Marketing & Paid Acquisition'],
];

export const TAX_CODES = ['VAT-20 (Standard)', 'US-CA-SALES (8.25%)', 'TAX-EXEMPT (0%)', 'ZERO-RATED (0%)'];

export const SYNC_OPTIONS = [
  { key: 'realtime', label: 'Real-time Sync', desc: 'Push approved Buki transactions to Sage immediately via webhook.' },
  { key: 'hourly', label: 'Hourly Batch Reconciliation', desc: 'Verify ledger totals and sync pending items at the top of each hour.' },
  { key: 'daily', label: 'Daily Ledger Digest', desc: 'Full chart-of-accounts refresh and EOD summary at 23:00 UTC.' },
];

export const LOG_STATUS = {
  success: { label: 'Success', tone: 'success', icon: 'check_circle' },
  warning: { label: 'Warning', tone: 'warning', icon: 'warning' },
  failed: { label: 'Failed', tone: 'danger', icon: 'error' },
};
