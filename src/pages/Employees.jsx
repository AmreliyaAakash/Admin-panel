import React from 'react';
import { Plus } from 'lucide-react';
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent,
  Badge, Button, Avatar, AvatarFallback,
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  getStatusVariant
} from '../ui';
import { EMPLOYEES_DATA } from '../data/dummy';
import { useToast } from '../context/ToastContext';

const Employees = () => {
  const { showToast } = useToast();

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
        <div>
          <CardTitle>Employees</CardTitle>
          <CardDescription>Team directory and department access</CardDescription>
        </div>
        <Button onClick={() => showToast('Invite Employee modal opened')}>
          <Plus className="h-4 w-4" /> Add Employee
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Employee</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {EMPLOYEES_DATA.map((e) => (
              <TableRow key={e.id}>
                <TableCell className="tabular-nums text-[hsl(var(--muted-foreground))]">{e.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <Avatar className="h-7 w-7"><AvatarFallback>{e.avatar}</AvatarFallback></Avatar>
                    <span className="font-medium">{e.name}</span>
                  </div>
                </TableCell>
                <TableCell>{e.role}</TableCell>
                <TableCell><Badge variant="outline">{e.dept}</Badge></TableCell>
                <TableCell className="text-[hsl(var(--muted-foreground))]">{e.joined}</TableCell>
                <TableCell><Badge variant={getStatusVariant(e.status)}>{e.status}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default Employees;
