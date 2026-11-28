import { useState } from 'react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import { Input, Select } from '../components/ui/Field';

const HEADERS = ['Buki Category', 'Sage Account Code', 'Sage Account Name', 'Tax Mapping', 'Status'];
const TH = 'sticky top-0 z-10 whitespace-nowrap border-b border-line bg-muted px-4 py-3 text-caption font-semibold uppercase tracking-wide text-ink-muted';

export default function MappingsPanel({ mappings, onEdit }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const q = search.trim().toLowerCase();
  const rows = mappings.filter(
    (m) =>
      (filter === 'all' || m.status === filter) &&
      (!q || [m.bukiCategory, m.sageCode, m.sageName].some((v) => v.toLowerCase().includes(q)))
  );

  return (
    <Card as="section" className="overflow-hidden">
      <CardHeader
        title="Account & Tax Mappings"
        description="Select a row to map a Buki category to a Sage ledger account."
        actions={
          <>
            <Input label="Search mappings" hideLabel type="search" placeholder="Filter categories or codes..."
              value={search} onChange={(e) => setSearch(e.target.value)} className="w-full sm:w-64" />
            <Select label="Filter by status" hideLabel value={filter} onChange={(e) => setFilter(e.target.value)}
              className="w-full sm:w-40">
              <option value="all">All Statuses</option>
              <option value="mapped">Mapped</option>
              <option value="unmapped">Unmapped</option>
            </Select>
          </>
        }
      />
      {rows.length === 0 ? (
        <EmptyState
          title="No matching mappings"
          description="Try a different search term or status."
          action={<Button onClick={() => { setSearch(''); setFilter('all'); }}>Clear filters</Button>}
        />
      ) : (
        <div className="max-h-[60vh] overflow-auto" tabIndex={0} role="region" aria-label="Mappings table">
          <table className="w-full border-separate border-spacing-0 text-left">
            <thead>
              <tr>
                {HEADERS.map((h) => <th key={h} scope="col" className={TH}>{h}</th>)}
                <th scope="col" className={`${TH} text-right`}>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => (
                <tr key={m.id} onClick={() => onEdit(m)}
                  className="cursor-pointer transition-colors even:bg-muted/50 hover:bg-accent-soft/60">
                  <td className="border-b border-line px-4 py-3 font-medium">{m.bukiCategory}</td>
                  <td className="whitespace-nowrap border-b border-line px-4 py-3 font-mono text-caption">{m.sageCode || '—'}</td>
                  <td className="border-b border-line px-4 py-3 text-ink-muted">{m.sageName}</td>
                  <td className="whitespace-nowrap border-b border-line px-4 py-3 font-mono text-caption text-ink-muted">
                    {m.taxMapping || 'Unassigned'}
                  </td>
                  <td className="border-b border-line px-4 py-3">
                    <Badge tone={m.status === 'mapped' ? 'success' : 'warning'}>
                      {m.status === 'mapped' ? 'Mapped' : 'Unmapped'}
                    </Badge>
                  </td>
                  <td className="border-b border-line px-4 py-3 text-right">
                    <Button size="sm" variant="ghost" icon={m.status === 'mapped' ? 'edit' : 'add_link'}
                      aria-label={`${m.status === 'mapped' ? 'Edit' : 'Map'} ${m.bukiCategory}`}
                      onClick={(e) => { e.stopPropagation(); onEdit(m); }}>
                      {m.status === 'mapped' ? 'Edit' : 'Map'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
