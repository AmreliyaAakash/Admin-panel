import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Clock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Button } from '../ui';
import { cn } from '../lib/utils';
import { useToast } from '../context/ToastContext';

const INITIAL_EVENTS = {
  5: [{ title: 'Sprint Review', time: '10:30 AM', tag: 'Team' }],
  12: [{ title: 'Q4 Analytics Sync', time: '02:00 PM', tag: 'Data' }],
  19: [
    { title: 'Admin v2 Launch', time: '11:00 AM', tag: 'Release' },
    { title: 'Design QA Check', time: '04:30 PM', tag: 'UI/UX' }
  ],
  24: [{ title: 'Vendor Audit', time: '03:00 PM', tag: 'Finance' }]
};

const Calendar = () => {
  const { showToast } = useToast();
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [selectedDay, setSelectedDay] = useState(19);

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const dayEvents = events[selectedDay] || [];

  const addEventToDay = (day) => {
    const newEv = { title: 'Sync Meeting', time: '01:30 PM', tag: 'Scheduled' };
    setEvents((prev) => ({ ...prev, [day]: [...(prev[day] || []), newEv] }));
    showToast(`Added event on Dec ${day}`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <Card className="lg:col-span-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>December 2026</CardTitle>
            <CardDescription>Select a date to view or schedule events</CardDescription>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon"><ChevronLeft className="h-4 w-4" /></Button>
            <Button variant="outline" size="icon"><ChevronRight className="h-4 w-4" /></Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium text-[hsl(var(--muted-foreground))] mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => {
              const isSelected = day === selectedDay;
              const count = (events[day] || []).length;
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={cn(
                    'h-16 sm:h-20 rounded-md border p-2 text-left transition cursor-pointer flex flex-col justify-between',
                    isSelected
                      ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary))]/10'
                      : 'border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))]'
                  )}
                >
                  <span className="text-xs font-semibold tabular-nums">{day}</span>
                  {count > 0 && (
                    <Badge className="text-[10px] px-1.5 py-0 w-fit">{count} event{count > 1 ? 's' : ''}</Badge>
                  )}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-4">
        <CardHeader>
          <CardTitle>Dec {selectedDay}, 2026</CardTitle>
          <CardDescription>{dayEvents.length} scheduled item(s)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {dayEvents.length === 0 ? (
            <p className="text-sm text-[hsl(var(--muted-foreground))] py-6 text-center">No events for this day.</p>
          ) : (
            dayEvents.map((ev, i) => (
              <div key={i} className="rounded-md border border-[hsl(var(--border))] p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{ev.title}</span>
                  <Badge variant="outline">{ev.tag}</Badge>
                </div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {ev.time}
                </p>
              </div>
            ))
          )}
          <Button className="w-full" onClick={() => addEventToDay(selectedDay)}>
            <Plus className="h-4 w-4" /> Add Event
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Calendar;
