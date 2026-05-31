import React from 'react';
import { Spinner } from '@/components/ui/Spinner';

export default function EventDetailLoading() {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <Spinner size="lg" />
    </div>
  );
}
