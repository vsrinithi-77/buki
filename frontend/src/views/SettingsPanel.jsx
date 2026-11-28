import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import Switch from '../components/ui/Switch';
import { SYNC_OPTIONS } from '../data/mockData';

export default function SettingsPanel({
  draft, dirty, onChange, onSave, onCancel, connected, testingConn, onTest, onToggleConnect,
}) {
  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <Card as="section">
        <CardHeader title="Automated Sync Frequency"
          description="Control how often Buki pushes approved expenses and pulls Sage chart-of-accounts updates." />
        <div className="divide-y divide-line px-4 sm:px-6">
          {SYNC_OPTIONS.map((item) => (
            <Switch key={item.key} label={item.label} description={item.desc} checked={draft[item.key]}
              onChange={(value) => onChange(item.key, value)} />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line p-4 sm:px-6">
          <p className="mr-auto text-caption text-ink-muted">
            {dirty ? 'You have unsaved changes.' : 'Saved settings last until the page is reloaded.'}
          </p>
          <Button disabled={!dirty} onClick={onCancel}>Cancel</Button>
          <Button variant="primary" disabled={!dirty} onClick={onSave}>Save changes</Button>
        </div>
      </Card>

      <Card as="section">
        <CardHeader title="Sage Intacct Connection" description="Check or change the connection to Sage Intacct."
          actions={<Badge tone={connected ? 'success' : 'danger'}>{connected ? 'Connected' : 'Disconnected'}</Badge>} />
        <div className="flex flex-wrap gap-2 p-4 sm:px-6">
          <Button icon="speed" loading={testingConn} onClick={onTest}>
            {testingConn ? 'Testing...' : 'Test Connection'}
          </Button>
          <Button variant="danger" icon={connected ? 'link_off' : 'link'} onClick={onToggleConnect}>
            {connected ? 'Disconnect' : 'Reconnect'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
