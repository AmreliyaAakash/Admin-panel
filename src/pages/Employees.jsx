import React from 'react';
import { Plus } from 'lucide-react';
import { Badge, Button, getStatusVariant } from '../ui';
import { DataTable, AvatarCell } from '../components/common';
import { EMPLOYEES_DATA } from '../data/dummy';
import { useToast } from '../context/ToastContext';

const columns = [
  { key: 'id', header: 'ID', className: 'tabular-nums text-[hsl(var(--muted-foreground))]', cell: (e) => e.id },
  { key: 'employee', header: 'Employee', cell: (e) => <AvatarCell initials={e.avatar} label={e.name} /> },
  { key: 'role', header: 'Role', cell: (e) => e.role },
  { key: 'dept', header: 'Department', cell: (e) => <Badge variant="outline">{e.dept}</Badge> },
  { key: 'joined', header: 'Joined', className: 'text-[hsl(var(--muted-foreground))]', cell: (e) => e.joined },
  { key: 'status', header: 'Status', cell: (e) => <Badge variant={getStatusVariant(e.status)}>{e.status}</Badge> }
];

const Employees = () => {
  const { showToast } = useToast();

  return (
    <DataTable
      title="Employees"
      description="Team directory and department access"
      action={
        <Button onClick={() => showToast('Invite Employee modal opened')}>
          <Plus className="h-4 w-4" /> Add Employee
        </Button>
      }
      columns={columns}
      rows={EMPLOYEES_DATA}
    />
  );
};

export default Employees;
