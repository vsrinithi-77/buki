import { useState } from 'react';
import Button from '../components/ui/Button';
import { Select } from '../components/ui/Field';
import Modal from '../components/ui/Modal';
import { SAGE_ACCOUNTS, TAX_CODES } from '../data/mockData';

export default function MappingDrawer({ mapping, onClose, onSave }) {
  const [account, setAccount] = useState(mapping.sageCode ? `${mapping.sageCode}|${mapping.sageName}` : '');
  const [taxCode, setTaxCode] = useState(mapping.taxMapping || '');

  return (
    <Modal
      eyebrow="Edit Ledger Mapping"
      title={mapping.bukiCategory}
      onClose={onClose}
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={() => onSave(account, taxCode)}>Save Mapping</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Select label="Sage Ledger Account" value={account} onChange={(e) => setAccount(e.target.value)}>
          <option value="">— Select Sage Ledger Account —</option>
          {SAGE_ACCOUNTS.map(([code, name]) => (
            <option key={code} value={`${code}|${name}`}>{code} · {name}</option>
          ))}
        </Select>
        <Select label="Sage Tax Code" value={taxCode} onChange={(e) => setTaxCode(e.target.value)} inputClassName="font-mono">
          <option value="">— Unassigned —</option>
          {TAX_CODES.map((code) => <option key={code} value={code}>{code}</option>)}
        </Select>
        {!account && (
          <p className="text-caption text-ink-muted">Saving without an account leaves this category unmapped.</p>
        )}
      </div>
    </Modal>
  );
}
