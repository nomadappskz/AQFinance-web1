
import React, { useState } from 'react';

interface ShiftStartModalProps {
  onStart: (salesperson: string, date: string) => void;
}

export const ShiftStartModal: React.FC<ShiftStartModalProps> = ({ onStart }) => {
  const [salesperson, setSalesperson] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (salesperson.trim() && date) {
      onStart(salesperson.trim(), date);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xl flex items-center justify-center p-4 z-50">
      <div className="bg-ios-secondary-bg-light dark:bg-ios-secondary-bg-dark rounded-2xl p-6 md:p-8 shadow-2xl w-full max-w-sm transform transition-all">
        <h2 className="text-2xl font-bold text-center mb-6 text-ios-label-light dark:text-ios-label-dark">Начать смену</h2>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="salesperson" className="text-sm font-medium text-ios-secondary-label-light dark:text-ios-secondary-label-dark">Продавец</label>
              <input
                id="salesperson"
                type="text"
                value={salesperson}
                onChange={(e) => setSalesperson(e.target.value)}
                className="mt-1 w-full p-3 bg-ios-bg-light dark:bg-ios-tertiary-bg-dark border border-ios-gray-300 dark:border-ios-gray-600 rounded-lg text-ios-label-light dark:text-ios-label-dark focus:ring-2 focus:ring-ios-blue focus:border-transparent transition"
                placeholder="Имя продавца"
                required
              />
            </div>
            <div>
              <label htmlFor="date" className="text-sm font-medium text-ios-secondary-label-light dark:text-ios-secondary-label-dark">Дата</label>
              <input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full p-3 bg-ios-bg-light dark:bg-ios-tertiary-bg-dark border border-ios-gray-300 dark:border-ios-gray-600 rounded-lg text-ios-label-light dark:text-ios-label-dark focus:ring-2 focus:ring-ios-blue focus:border-transparent transition"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full mt-8 bg-ios-blue text-white font-semibold py-3 rounded-lg hover:bg-opacity-90 active:scale-95 transition-all"
          >
            Начать
          </button>
        </form>
      </div>
    </div>
  );
};
