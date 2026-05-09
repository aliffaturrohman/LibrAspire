'use client';
import React from 'react';
import { Card, Table, Badge } from '@/components/ui';
import { Key } from 'lucide-react';

export default function PermissionsPage() {
  const permissions = [
    { id: 1, name: 'manage_users', module: 'Users', description: 'Create, update, and delete users' },
    { id: 2, name: 'create_book', module: 'Books', description: 'Add new books to catalog' },
    { id: 3, name: 'approve_loan', module: 'Loans', description: 'Approve or reject loan requests' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">Permission Management</h1>
      <Card>
        <Table 
          columns={[
            { id: 'name', label: 'Permission Name' },
            { id: 'module', label: 'Module' },
            { id: 'description', label: 'Description' }
          ]}
          data={permissions}
          renderCell={(item, colId) => {
            if (colId === 'name') return <Badge variant="primary">{item.name}</Badge>;
            return item[colId];
          }}
        />
      </Card>
    </div>
  );
}
