import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import Icon from '../components/ui/Icon';
import Skeleton from '../components/ui/Skeleton';
import { LOG_STATUS } from '../data/mockData';

function Stat({ label, icon, value, note, badge }) {
  return (
    <Card as="article" className="flex flex-col gap-2 p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-medium text-ink-muted">{label}</h2>
        <Icon name={icon} className="text-[20px] text-ink-muted" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-stat font-medium tabular-nums">{value}</p>
        {badge}
      </div>
      <p className="text-caption text-ink-muted">{note}</p>
    </Card>
  );
}

function getHealth(connected, failedCount) {
  if (!connected) return { label: 'Disconnected', tone: 'danger', icon: 'link_off' };
  if (failedCount > 0) return { label: 'Needs attention', tone: 'warning', icon: 'warning' };
  return { label: 'Healthy', tone: 'success', icon: 'check_circle' };
}

export default function OverviewPanel({
  connected, healthInfo, healthLoading, lastSynced, totalDocs, pendingDocs,
  successCount, failedCount, logs, syncing, testingConn, onSync, onTest, onToggleConnect, onViewLogs,
}) {
  const health = getHealth(connected, failedCount);

  return (
    <div className="flex flex-col gap-6">
      <Card className="flex flex-col gap-4 p-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={health.tone} icon={health.icon}>{health.label}</Badge>
            <Badge tone={connected ? 'success' : 'danger'}>{connected ? 'Connected' : 'Disconnected'}</Badge>
          </div>
          <h2 className="break-words text-heading font-semibold">
            Sage Intacct ·{' '}
            {healthLoading ? <Skeleton className="h-4 w-48" /> : healthInfo?.bukiUrl || 'https://my-buki.onrender.com'}
          </h2>
          <dl className="flex flex-wrap gap-x-6 gap-y-1 text-ink-muted">
            <div className="flex gap-2">
              <dt>Last synced</dt>
              <dd className="font-mono text-caption leading-[1.375rem] text-ink">{lastSynced}</dd>
            </div>
            <div className="flex gap-2">
              <dt>Mode</dt>
              <dd className="font-mono text-caption leading-[1.375rem] text-ink">
                {healthLoading ? <Skeleton className="h-3 w-24" /> : healthInfo?.sageMode || 'buki-upstream'}
              </dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" icon="sync" loading={syncing} onClick={onSync}>
            {syncing ? 'Syncing...' : 'Sync Now'}
          </Button>
          <Button icon="speed" loading={testingConn} onClick={onTest}>
            {testingConn ? 'Testing...' : 'Test Connection'}
          </Button>
          <Button variant="danger" icon={connected ? 'link_off' : 'link'} onClick={onToggleConnect}>
            {connected ? 'Disconnect' : 'Reconnect'}
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Documents Processed" icon="description" value={totalDocs.toLocaleString()}
          note="Invoices, receipts & credit notes synced MTD" badge={<Badge tone="success">+12.4%</Badge>} />
        <Stat label="Pending Syncs" icon="schedule" value={pendingDocs}
          note="Awaiting next hourly batch or manual trigger"
          badge={pendingDocs > 0 ? <Badge tone="warning">Queued</Badge> : <Badge tone="success">Clear</Badge>} />
        <Stat label="Successful Events" icon="check_circle" value={successCount} note="In the recent activity below" />
        <Stat label="Failed Transactions" icon="error" value={failedCount} note="In the recent activity below"
          badge={failedCount > 0 ? <Badge tone="danger">Action needed</Badge> : <Badge tone="success">All clear</Badge>} />
      </div>

      <Card as="section">
        <CardHeader title="Recent Activity" description="Latest synchronization events."
          actions={<Button size="sm" onClick={onViewLogs}>View all logs</Button>} />
        {logs.length === 0 ? (
          <EmptyState icon="history" title="No activity yet" />
        ) : (
          <ol className="p-5 sm:px-6">
            {logs.slice(0, 5).map((log, index, list) => {
              const status = LOG_STATUS[log.status];
              return (
                <li key={log.id} className="relative flex gap-3 pb-5 last:pb-0">
                  {index < list.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[13px] top-7 w-px bg-line" />}
                  <Badge tone={status.tone} className="h-7 w-7 shrink-0 justify-center !px-0">
                    <Icon name={status.icon} className="text-[16px]" />
                  </Badge>
                  <div className="min-w-0 flex-1">
                    <p>
                      <span className="font-mono text-caption font-medium">{log.batchId}</span>
                      <span className="text-ink-muted"> · {log.vendor}</span>
                    </p>
                    <p className="text-caption text-ink-muted">
                      {status.label} · {log.direction}{log.errorTitle ? ` · ${log.errorTitle}` : ''}
                    </p>
                  </div>
                  <time className="font-mono text-caption text-ink-muted">{log.timestamp}</time>
                </li>
              );
            })}
          </ol>
        )}
      </Card>
    </div>
  );
}
