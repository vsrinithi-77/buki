import { Fragment, useState } from 'react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import { Select } from '../components/ui/Field';
import IconButton from '../components/ui/IconButton';
import { LOG_STATUS } from '../data/mockData';

const TH = 'whitespace-nowrap border-b border-line bg-muted px-4 py-3 text-caption font-semibold uppercase tracking-wide text-ink-muted';

export default function LogsPanel({ logs, expandedIds, onToggle, onRetry, onCopy }) {
  const [filter, setFilter] = useState('all');
  const rows = logs.filter((l) => filter === 'all' || l.status === filter);

  return (
    <Card as="section" className="overflow-hidden">
      <CardHeader
        title="Sync Logs & Error Handling"
        description="Expand failed or warning rows to inspect diagnostics."
        actions={
          <Select label="Filter by status" hideLabel value={filter} onChange={(e) => setFilter(e.target.value)} className="w-44">
            <option value="all">All Events</option>
            <option value="success">Success</option>
            <option value="warning">Warning</option>
            <option value="failed">Failed</option>
          </Select>
        }
      />
      {rows.length === 0 ? (
        <EmptyState
          title="No matching events"
          description="No sync events have this status."
          action={<Button onClick={() => setFilter('all')}>Show all events</Button>}
        />
      ) : (
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Sync logs table">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                {['Time', 'Batch / Document', 'Direction', 'Status'].map((h) => <th key={h} scope="col" className={TH}>{h}</th>)}
                <th scope="col" className={`${TH} text-right`}>Details</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((log) => {
                const hasDetail = log.status !== 'success';
                const expanded = hasDetail && expandedIds.has(log.id);
                const status = LOG_STATUS[log.status];
                return (
                  <Fragment key={log.id}>
                    <tr onClick={() => hasDetail && onToggle(log.id)}
                      className={`border-b border-line transition-colors ${hasDetail ? 'cursor-pointer hover:bg-muted/60' : ''}`}>
                      <td className="px-4 py-3 font-mono text-caption text-ink-muted">{log.timestamp}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <span className="whitespace-nowrap font-mono text-caption font-medium">{log.batchId}</span>
                          <IconButton icon="content_copy" label={`Copy batch ID ${log.batchId}`}
                            onClick={(e) => { e.stopPropagation(); onCopy(log.batchId); }} />
                          <span className="whitespace-nowrap text-ink-muted">{log.vendor}</span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-caption text-ink-muted">{log.direction}</td>
                      <td className="px-4 py-3"><Badge tone={status.tone} icon={status.icon}>{status.label}</Badge></td>
                      <td className="px-4 py-3 text-right">
                        {hasDetail ? (
                          <Button size="sm" variant="ghost" icon={expanded ? 'expand_less' : 'expand_more'}
                            aria-expanded={expanded}
                            aria-label={`${expanded ? 'Hide' : 'Inspect'} details for ${log.batchId}`}
                            onClick={(e) => { e.stopPropagation(); onToggle(log.id); }}>
                            {expanded ? 'Hide' : 'Inspect'}
                          </Button>
                        ) : (
                          <span className="text-ink-muted">—</span>
                        )}
                      </td>
                    </tr>
                    {expanded && (
                      <tr className="border-b border-line bg-muted/50">
                        <td colSpan={5} className="px-4 py-3">
                          <div className="flex flex-col gap-4 rounded border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex flex-col gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <Badge tone={status.tone} className="font-mono">{log.httpCode}</Badge>
                                <span className="font-semibold">{log.errorTitle}</span>
                              </div>
                              <p className="break-words font-mono text-caption text-ink-muted">{log.errorDetail}</p>
                            </div>
                            {log.status === 'failed' && (
                              <Button variant="primary" icon="refresh" className="shrink-0" onClick={() => onRetry(log.id)}>
                                Retry Sync
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
