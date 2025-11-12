import React, { useRef, useState } from 'react';
import { Sale, PaymentMethod } from '../types';
import { TrashIcon, PencilIcon } from './Icons';

interface SaleItemProps {
  sale: Sale;
  onDelete: (id: string) => void;
  onEdit: (sale: Sale) => void;
  isFirst: boolean;
  isLast: boolean;
}

const ACTION_WIDTH = 80; // Width of a single action button in px
const ACTIONS_COUNT = 2;

export const SaleItem: React.FC<SaleItemProps> = ({ sale, onDelete, onEdit, isFirst, isLast }) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const [dragX, setDragX] = useState(0);
  const startX = useRef(0);
  const isDragging = useRef(false);

  const handleDragStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    isDragging.current = true;
    if(itemRef.current) {
      itemRef.current.style.transition = 'none';
    }
  };

  const handleDragMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - startX.current;
    if (diff < 0) { // Only allow swiping left
       setDragX(Math.max(diff, -ACTION_WIDTH * ACTIONS_COUNT - 20));
    }
  };

  const handleDragEnd = () => {
    isDragging.current = false;
    if(itemRef.current) {
        itemRef.current.style.transition = 'transform 0.3s ease-out';
    }
    
    if (dragX < -(ACTION_WIDTH * ACTIONS_COUNT / 2)) {
      setDragX(-ACTION_WIDTH * ACTIONS_COUNT);
    } else {
      setDragX(0);
    }
  };
  
  const resetPosition = () => {
    if(itemRef.current) {
        itemRef.current.style.transition = 'transform 0.3s ease-out';
    }
    setDragX(0);
  }

  const handleDelete = () => {
    onDelete(sale.id);
    resetPosition();
  }

  const handleEdit = () => {
    onEdit(sale);
    resetPosition();
  }
  

  return (
    <div className="sale-item-wrapper sale-item-enter">
      <div className="sale-item-actions">
          <button onClick={handleEdit} className="bg-blue-500 text-white flex items-center justify-center" style={{width: `${ACTION_WIDTH}px`}}>
              <PencilIcon className="w-6 h-6" />
          </button>
          <button onClick={handleDelete} className="bg-red-500 text-white flex items-center justify-center" style={{width: `${ACTION_WIDTH}px`}}>
              <TrashIcon className="w-6 h-6" />
          </button>
      </div>

      <div
        ref={itemRef}
        className="sale-item-content bg-ios-secondary-bg-light dark:bg-ios-secondary-bg-dark w-full"
        style={{ transform: `translateX(${dragX}px)` }}
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >
        <div className={`flex items-center justify-between p-4 ${!isLast ? 'border-b border-ios-gray-200 dark:border-ios-gray-600' : ''}`}>
          <div>
            <p className="font-semibold">{sale.product}</p>
            <p className={`text-sm ${sale.paymentMethod === PaymentMethod.Cash ? 'text-green-500' : 'text-blue-500'}`}>
              {sale.paymentMethod}
            </p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-lg">{sale.price.toLocaleString('ru-RU')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
