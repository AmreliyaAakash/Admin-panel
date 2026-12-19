import React from 'react';
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent,
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell
} from '../../ui';

/**
 * Config-driven table wrapped in a Card.
 *
 * columns: [{ key, header, cell(row) => node, className?, headClassName? }]
 * rows: array of data, each row needs a stable `rowKey(row)` (defaults to row.id)
 */
const DataTable = ({
  title,
  description,
  action,
  columns,
  rows,
  rowKey = (row) => row.id,
  contentClassName = 'p-0',
  emptyLabel = 'No records found.',
  bordered = false,
  children
}) => (
  <Card>
    {(title || description || action) && (
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
        <div>
          {title && <CardTitle>{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {action}
      </CardHeader>
    )}
    <CardContent className={contentClassName}>
      {children}
      <div className={bordered ? 'rounded-md border border-[hsl(var(--border))]' : undefined}>
        <Table>
        <TableHeader>
          <TableRow>
            {columns.map((col) => (
              <TableHead key={col.key} className={col.headClassName}>
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell
                className="text-center text-[hsl(var(--muted-foreground))] py-8"
                colSpan={columns.length}
              >
                {emptyLabel}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow key={rowKey(row)}>
                {columns.map((col) => (
                  <TableCell key={col.key} className={col.className}>
                    {col.cell(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
        </Table>
      </div>
    </CardContent>
  </Card>
);

export default DataTable;
