import React, { useState } from 'react';
import TimetableTab from './TimetableTab';
import ExamsTab from './ExamsTab';
import CalendarTab from './CalendarTab';
import AdminSidebar from '../../../components/admin/AdminSidebar';

const SchedulePage = () => {
  const [activeTab, setActiveTab] = useState('timetable');
  const academicYear = '2025-2026';

  const tabs = [
    { id: 'timetable', label: 'Timetable Builder' },
    { id: 'exams', label: 'Exam Scheduler' },
    { id: 'calendar', label: 'Calendar' }
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <AdminSidebar activeItem="Schedule" />
      
      <main className="flex-1 p-8">
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">Scheduling</h1>
              <p className="text-slate-500 mt-2 text-lg">Manage timetables, exams, and school events for {academicYear}.</p>
            </div>
          </div>

      <div className="flex space-x-1 p-1 bg-slate-100/80 rounded-2xl w-full max-w-md">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-3 text-sm font-bold rounded-xl transition-all ${
              activeTab === tab.id
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

          <div className="mt-8">
            {activeTab === 'timetable' && <TimetableTab academicYear={academicYear} />}
            {activeTab === 'exams' && <ExamsTab academicYear={academicYear} />}
            {activeTab === 'calendar' && <CalendarTab academicYear={academicYear} />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SchedulePage;
