import React from 'react';
import { Shift } from '../types';
import { WhatsAppIcon } from './Icons';

interface EndShiftModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShare: () => void;
  onFinish: () => void;
  shift: Shift | null;
  cashTotal: number;
  cardTotal: number;
  grandTotal: number;
}

export const EndShiftModal: React.FC<EndShiftModalProps> = ({ isOpen, onClose, onShare, onFinish, shift, cashTotal, cardTotal, grandTotal }) => {
  if (!isOpen || !shift) return null;

  const formattedDate = new Date(shift.date).toLocaleDateString('ru-RU');

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xl flex items-center justify-center p-4 z-50">
      <div className="bg-ios-secondary-bg-light dark:bg-ios-secondary-bg-dark rounded-2xl p-6 md:p-8 shadow-2xl w-full max-w-sm transform transition-all">
        <h2 className="text-2xl font-bold text-center mb-4 text-ios-label-light dark:text-ios-label-dark">Завершить смену?</h2>
        <div className="text-sm text-ios-secondary-label-light dark:text-ios-secondary-label-dark space-y-2 mb-6 p-4 bg-ios-bg-light dark:bg-ios-tertiary-bg-dark rounded-lg">
            <div className="flex justify-between"><span className="font-medium">Продавец:</span> <span>{shift.salesperson}</span></div>
            <div className="flex justify-between"><span className="font-medium">Дата:</span> <span>{formattedDate}</span></div>
            <hr className="border-ios-gray-300 dark:border-ios-gray-600 my-2"/>
            <div className="flex justify-between"><span className="font-medium">Наличными:</span> <span>{cashTotal.toLocaleString('ru-RU')}</span></div>
            <div className="flex justify-between"><span className="font-medium">Безнал:</span> <span>{cardTotal.toLocaleString('ru-RU')}</span></div>
            <div className="flex justify-between text-base font-bold text-ios-label-light dark:text-ios-label-dark mt-1"><span >Итог:</span> <span>{grandTotal.toLocaleString('ru-RU')}</span></div>
        </div>

        <div className="space-y-3">
          <button
            onClick={onShare}
            className="w-full bg-green-500 text-white font-semibold py-3 rounded-lg hover:bg-green-600 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Поделиться и Завершить
          </button>
          <button
            onClick={onFinish}
            className="w-full bg-ios-blue text-white font-semibold py-3 rounded-lg hover:bg-opacity-90 active:scale-95 transition-all"
          >
            Просто Завершить
          </button>
          <button
            onClick={onClose}
            className="w-full bg-ios-gray-200 dark:bg-ios-gray-500 text-ios-label-light dark:text-ios-label-dark font-semibold py-3 rounded-lg hover:bg-opacity-90 active:scale-95 transition-all"
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
};
