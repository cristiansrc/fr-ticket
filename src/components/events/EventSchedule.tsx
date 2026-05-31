import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-solid-svg-icons';

interface ScheduleItem {
  time: string;
  title: string;
  description?: string;
}

interface EventScheduleProps {
  schedule?: ScheduleItem[];
}

export function EventSchedule({ schedule }: EventScheduleProps) {
  if (!schedule || schedule.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-text flex items-center gap-2">
        <FontAwesomeIcon icon={faClock} className="text-primary" />
        Event Schedule
      </h3>
      <div className="space-y-2">
        {schedule.map((item, index) => (
          <div
            key={index}
            className="flex gap-4 p-3 rounded-lg border border-border hover:bg-bg-light transition-colors"
          >
            <div className="shrink-0 w-16 text-center">
              <span className="text-sm font-bold text-primary">{item.time}</span>
            </div>
            <div>
              <p className="font-medium text-text">{item.title}</p>
              {item.description && (
                <p className="text-sm text-text-light">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
