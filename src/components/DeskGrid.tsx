import React from 'react';
import { DeskStatus } from '../types';
import DeskCard from './DeskCard';

interface DeskGridProps {
  desks: DeskStatus[];
  date: string;
}

export default function DeskGrid({ desks, date }: DeskGridProps) {
  return (
    <div className="grid grid-cols-3 gap-4 mt-4">
      {desks.map((desk) => (
        <DeskCard key={desk.id} desk={desk} date={date} />
      ))}
    </div>
  );
}


