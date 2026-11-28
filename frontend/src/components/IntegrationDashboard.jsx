import { useCallback, useEffect, useState } from 'react';
import { checkBukiHealth, fetchHealth } from '../services/api';
import { INITIAL_LOGS, INITIAL_MAPPINGS } from '../data/mockData';
import MobileMenu from './layout/MobileMenu';
import { Sidebar } from './layout/Sidebar';
import TopBar from './layout/TopBar';
import Toast from './ui/Toast';
import LogsPanel from '../views/LogsPanel';
import MappingDrawer from '../views/MappingDrawer';
import MappingsPanel from '../views/MappingsPanel';
import OverviewPanel from '../views/OverviewPanel';
import SettingsPanel from '../views/SettingsPanel';

const VIEW_META = {
  dashboard: {
    title: 'Integration Overview',
    subtitle: 'Monitor Sage ledger health, expense category mappings, and automated sync activity.',
  },

  mappings: {
    title: 'Account & Tax Mappings',
    subtitle: 'Map Buki expense categories and tax codes to your Sage Intacct Chart of Accounts.',
  },
  logs: {
    title: 'Sync Logs & Diagnostics',
    subtitle: 'Inspect batch history, diagnose Sage API errors, and retry failed transactions.',
  },
  settings: {
    title: 'Connector Settings',
    subtitle: 'Manage automated sync schedules and the Sage connection.',
  },
};

export default function IntegrationDashboard() {
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [connected, setConnected] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [testingConn, setTestingConn] = useState(false);
  const [healthInfo, setHealthInfo] = useState(null);
  const [healthLoading, setHealthLoading] = useState(true);

  const [totalDocs, setTotalDocs] = useState(14826);
  const [pendingDocs, setPendingDocs] = useState(18);
  const [lastSynced, setLastSynced] = useState('Nov 25, 2026 · 08:34:12 PST');

  const [mappings, setMappings] = useState(INITIAL_MAPPINGS);
  const [editingMapping, setEditingMapping] = useState(null);

  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [expandedLogIds, setExpandedLogIds] = useState(() => new Set(['log-1']));

  const [toggles, setToggles] = useState({ realtime: true, hourly: true, daily: false });
  const [draftToggles, setDraftToggles] = useState(toggles);

  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchHealth()
      .then((data) => setHealthInfo(data))
      .catch(() => {})
      .finally(() => setHealthLoading(false));
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);
  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);

  function showToast(message, tone = 'success') {
    setToast({ message, tone });
  }

  function handleSyncNow() {
    if (!connected) {
      showToast('Reconnect to Sage Intacct before running a manual sync.', 'warning');
      return;
    }
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      const now = new Date();
      const ts = now.toTimeString().slice(0, 8);
      setLastSynced(`Nov 25, 2026 · ${ts} PST`);
      setTotalDocs((prev) => prev + pendingDocs);
      setPendingDocs(0);
      showToast(`Synced ${pendingDocs} queued documents to Sage Intacct.`, 'success');
    }, 800);
  }

  async function handleTestConnection() {
    if (!connected) {
      showToast('Connection test failed: integration is currently disconnected.', 'error');
      return;
    }
    setTestingConn(true);
    try {
      const res = await checkBukiHealth();
      showToast(
        `Connected to ${res.target} (status: ${res.upstream?.status || 'ok'}).`,
        'success'
      );
    } catch (err) {
      showToast(err.message || 'Failed to reach upstream Buki backend.', 'error');
    } finally {
      setTestingConn(false);
    }
  }

  function handleToggleConnect() {
    setConnected((prev) => {
      const next = !prev;
      showToast(
        next
          ? 'Reconnected to Sage Intacct (US-CORP-01).'
          : 'Disconnected from Sage Intacct. Automated sync paused.',
        next ? 'success' : 'warning'
      );
      return next;
    });
  }

  function saveMappingDrawer(drawerAccount, drawerTaxCode) {
    if (!editingMapping) return;
    setMappings((prev) =>
      prev.map((m) => {
        if (m.id !== editingMapping.id) return m;
        if (drawerAccount) {
          const [code, name] = drawerAccount.split('|');
          showToast(`Mapped "${m.bukiCategory}" to ${code}.`, 'success');
          return {
            ...m,
            sageCode: code,
            sageName: name,
            taxMapping: drawerTaxCode || 'TAX-EXEMPT (0%)',
            status: 'mapped',
          };
        }
        showToast(`Cleared mapping for "${m.bukiCategory}".`, 'warning');
        return {
          ...m,
          sageCode: '',
          sageName: 'Not assigned',
          taxMapping: '',
          status: 'unmapped',
        };
      })
    );
    setEditingMapping(null);
  }

  function retryLog(id) {
    setLogs((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, status: 'success', httpCode: '', errorTitle: '', errorDetail: '' } : l
      )
    );
    setExpandedLogIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    const target = logs.find((l) => l.id === id);
    if (target) showToast(`Retried "${target.batchId}" — posted to Sage Intacct.`, 'success');
  }

  function toggleLog(id) {
    setExpandedLogIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${text}.`);
    } catch {
      showToast(`Could not copy. Select ${text} and copy it manually.`, 'error');
    }
  }

  function saveSettings() {
    setToggles(draftToggles);
    showToast('Sync settings saved.');
  }

  function navigate(view) {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }

  const unmappedCount = mappings.filter((m) => m.status === 'unmapped').length;
  const failedCount = logs.filter((l) => l.status === 'failed').length;
  const successCount = logs.filter((l) => l.status === 'success').length;
  const settingsDirty = Object.keys(toggles).some((key) => toggles[key] !== draftToggles[key]);

  let host = 'US-CORP-01';
  try {
    if (healthInfo?.bukiUrl) host = new URL(healthInfo.bukiUrl).host;
  } catch {
    host = healthInfo.bukiUrl;
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'mappings', label: 'Mappings', icon: 'account_tree', badge: unmappedCount, badgeTone: 'warning', badgeLabel: 'unmapped' },
    { id: 'logs', label: 'Sync Logs', icon: 'receipt_long', badge: failedCount, badgeTone: 'danger', badgeLabel: 'failed' },
    { id: 'settings', label: 'Settings', icon: 'settings' },
  ];
  const nav = { items: navItems, activeView, onNavigate: navigate };
  const connectionProps = { connected, testingConn, onTest: handleTestConnection, onToggleConnect: handleToggleConnect };
  const meta = VIEW_META[activeView];

  return (
    <div className="flex min-h-screen">
      <a href="#main-content"
        className="sr-only rounded bg-accent px-4 py-2 font-medium text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70]">
        Skip to content
      </a>

      <Sidebar {...nav} collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((c) => !c)} />
      {mobileMenuOpen && <MobileMenu {...nav} onClose={closeMenu} />}

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          crumb={navItems.find((i) => i.id === activeView).label}
          onOpenMenu={() => setMobileMenuOpen(true)}
          onHome={() => navigate('dashboard')}
          host={host}
          onOpenSettings={() => navigate('settings')}
        />
        <main id="main-content" tabIndex={-1} className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
          <div>
            <h1 className="text-title font-semibold">{meta.title}</h1>
            <p className="text-ink-muted">{meta.subtitle}</p>
          </div>

          {activeView === 'dashboard' && (
            <OverviewPanel
              {...connectionProps}
              healthInfo={healthInfo}
              healthLoading={healthLoading}
              lastSynced={lastSynced}
              totalDocs={totalDocs}
              pendingDocs={pendingDocs}
              successCount={successCount}
              failedCount={failedCount}
              logs={logs}
              syncing={syncing}
              onSync={handleSyncNow}
              onViewLogs={() => navigate('logs')}
            />
          )}
          {(activeView === 'dashboard' || activeView === 'mappings') && (
            <MappingsPanel mappings={mappings} onEdit={setEditingMapping} />
          )}
          {(activeView === 'dashboard' || activeView === 'logs') && (
            <LogsPanel logs={logs} expandedIds={expandedLogIds} onToggle={toggleLog} onRetry={retryLog} onCopy={copyText} />
          )}
          {activeView === 'settings' && (
            <SettingsPanel
              {...connectionProps}
              draft={draftToggles}
              dirty={settingsDirty}
              onChange={(key, value) => setDraftToggles((p) => ({ ...p, [key]: value }))}
              onSave={saveSettings}
              onCancel={() => setDraftToggles(toggles)}
            />
          )}
        </main>
      </div>

      {editingMapping && (
        <MappingDrawer mapping={editingMapping} onClose={() => setEditingMapping(null)} onSave={saveMappingDrawer} />
      )}
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
