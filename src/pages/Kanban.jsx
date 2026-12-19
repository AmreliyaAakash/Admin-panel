import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import { INITIAL_KANBAN } from '../data/dummy';
import { useToast } from '../context/ToastContext';

const COLUMNS = [
  { key: 'todo', title: 'To Do', next: 'inProgress' },
  { key: 'inProgress', title: 'In Progress', next: 'review' },
  { key: 'review', title: 'Review', next: 'done' },
  { key: 'done', title: 'Done', next: 'todo' }
];

const Kanban = () => {
  const { showToast } = useToast();
  const [kanban, setKanban] = useState(INITIAL_KANBAN);

  const moveKanbanTask = (taskId, fromCol, toCol) => {
    const task = kanban[fromCol].find((t) => t.id === taskId);
    if (!task) return;
    setKanban((prev) => ({
      ...prev,
      [fromCol]: prev[fromCol].filter((t) => t.id !== taskId),
      [toCol]: [task, ...prev[toCol]]
    }));
    showToast(`Moved "${task.title}"`);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Kanban Board</h1>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">Track sprint tasks across 4 workflow stages</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {COLUMNS.map((col) => (
          <div key={col.key} className="rounded-xl bg-[hsl(var(--muted))]/60 border border-[hsl(var(--border))] p-3 space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-sm font-semibold">{col.title}</span>
              <Badge variant="secondary">{kanban[col.key].length}</Badge>
            </div>
            {kanban[col.key].map((task) => (
              <Card key={task.id} className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">{task.tag}</Badge>
                  <Badge variant={task.priority === 'High' ? 'destructive' : 'warning'}>{task.priority}</Badge>
                </div>
                <p className="text-sm font-medium">{task.title}</p>
                <div className="flex justify-end">
                  <Button variant="ghost" size="sm" onClick={() => moveKanbanTask(task.id, col.key, col.next)}>
                    Move <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Kanban;
