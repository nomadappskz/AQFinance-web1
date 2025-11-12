import React, { useState, useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Shift, Sale, ProductType, PaymentMethod } from './types';
import { ShiftStartModal } from './components/ShiftStartModal';
import { EndShiftModal } from './components/EndShiftModal';
import { EditSaleModal } from './components/EditSaleModal';
import { SaleItem } from './components/SaleItem';
import { PlusIcon, PowerIcon, ReceiptIcon } from './components/Icons';

const PRODUCTS = Object.values(ProductType);

const App: React.FC = () => {
  const [shift, setShift] = useLocalStorage<Shift | null>('currentShift', null);
  const [product, setProduct] = useState<ProductType>(ProductType.Earrings);
  const [price, setPrice] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.Cash);
  const [showEndShiftModal, setShowEndShiftModal] = useState(false);
  const [editingSale, setEditingSale] = useState<Sale | null>(null);


  const handleStartShift = (salesperson: string, date: string) => {
    setShift({ salesperson, date, sales: [] });
  };

  const handleAddSale = (e: React.FormEvent) => {
    e.preventDefault();
    const priceValue = parseFloat(price);
    if (!shift || isNaN(priceValue) || priceValue <= 0) return;

    const newSale: Sale = {
      id: new Date().toISOString(),
      product,
      price: priceValue,
      paymentMethod,
    };

    setShift({
      ...shift,
      sales: [newSale, ...shift.sales],
    });

    setPrice('');
  };

  const handleDeleteSale = (saleId: string) => {
    if (!shift) return;
    setShift({
      ...shift,
      sales: shift.sales.filter((sale) => sale.id !== saleId),
    });
  };
  
  const handleSelectSaleToEdit = (sale: Sale) => {
    setEditingSale(sale);
  };

  const handleUpdateSale = (updatedSale: Sale) => {
    if (!shift) return;
    setShift({
      ...shift,
      sales: shift.sales.map(sale => sale.id === updatedSale.id ? updatedSale : sale)
    });
    setEditingSale(null);
  };

  const { cashTotal, cardTotal, grandTotal } = useMemo(() => {
    if (!shift) return { cashTotal: 0, cardTotal: 0, grandTotal: 0 };
    return shift.sales.reduce(
      (totals, sale) => {
        if (sale.paymentMethod === PaymentMethod.Cash) {
          totals.cashTotal += sale.price;
        } else {
          totals.cardTotal += sale.price;
        }
        totals.grandTotal += sale.price;
        return totals;
      },
      { cashTotal: 0, cardTotal: 0, grandTotal: 0 }
    );
  }, [shift]);

  const handleShareAndEndShift = () => {
    if (!shift) return;

    const formattedDate = new Date(shift.date).toLocaleDateString('ru-RU');
    
    let salesText = shift.sales
      .slice().reverse()
      .map((sale, index) => 
        `${index + 1}. ${sale.product} - ${sale.price.toLocaleString('ru-RU')} (${sale.paymentMethod})`
      )
      .join('\n');

    if (!salesText) {
        salesText = "Продаж не было";
    }

    const summaryText = `
*Отчет за смену*
-------------------
*Продавец:* ${shift.salesperson}
*Дата:* ${formattedDate}
-------------------
*Продажи:*
${salesText}
-------------------
*Итог Наличными:* ${cashTotal.toLocaleString('ru-RU')}
*Итог Безнал:* ${cardTotal.toLocaleString('ru-RU')}
-------------------
*Общий Итог:* ${grandTotal.toLocaleString('ru-RU')}
    `.trim();

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(summaryText)}`;
    window.open(whatsappUrl, '_blank');
    setShift(null);
    setShowEndShiftModal(false);
  };

  const handleJustEndShift = () => {
    setShift(null);
    setShowEndShiftModal(false);
  };

  if (!shift) {
    return <ShiftStartModal onStart={handleStartShift} />;
  }

  return (
    <div className="min-h-screen text-ios-label-light dark:text-ios-label-dark font-sans">
      <main className="max-w-4xl mx-auto p-4 md:p-6 pb-40">
        <header className="mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Sales Tracker</h1>
              <p className="text-ios-secondary-label-light dark:text-ios-secondary-label-dark">
                {shift.salesperson} - {new Date(shift.date).toLocaleDateString('ru-RU')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-ios-secondary-label-light dark:text-ios-secondary-label-dark">Итог</p>
              <p className="font-bold text-2xl text-ios-blue">{grandTotal.toLocaleString('ru-RU')}</p>
            </div>
          </div>
        </header>

        {/* Add Sale Form */}
        <div className="bg-ios-secondary-bg-light dark:bg-ios-secondary-bg-dark p-4 rounded-2xl mb-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4 px-2">Добавить продажу</h2>
          <form onSubmit={handleAddSale} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label htmlFor="product" className="sr-only">Товар</label>
              <select
                id="product"
                value={product}
                onChange={(e) => setProduct(e.target.value as ProductType)}
                className="w-full p-3 bg-ios-tertiary-bg-light dark:bg-ios-tertiary-bg-dark border border-ios-gray-300 dark:border-ios-gray-600 rounded-lg focus:ring-2 focus:ring-ios-blue focus:border-transparent transition"
              >
                {PRODUCTS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="price" className="sr-only">Цена</label>
              <input
                id="price"
                type="number"
                inputMode="decimal"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full p-3 bg-ios-tertiary-bg-light dark:bg-ios-tertiary-bg-dark border border-ios-gray-300 dark:border-ios-gray-600 rounded-lg focus:ring-2 focus:ring-ios-blue focus:border-transparent transition"
                placeholder="Цена"
                required
              />
            </div>

            <div className="flex items-end">
              <div className="w-full flex bg-ios-tertiary-bg-light dark:bg-ios-tertiary-bg-dark rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => setPaymentMethod(PaymentMethod.Cash)}
                  className={`w-1/2 py-2 rounded-md text-sm font-semibold transition-colors ${paymentMethod === PaymentMethod.Cash ? 'bg-white dark:bg-ios-gray-500 text-ios-blue dark:text-white shadow-sm' : 'text-ios-secondary-label-light dark:text-ios-secondary-label-dark'}`}
                >
                  {PaymentMethod.Cash}
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod(PaymentMethod.Card)}
                  className={`w-1/2 py-2 rounded-md text-sm font-semibold transition-colors ${paymentMethod === PaymentMethod.Card ? 'bg-white dark:bg-ios-gray-500 text-ios-blue dark:text-white shadow-sm' : 'text-ios-secondary-label-light dark:text-ios-secondary-label-dark'}`}
                >
                  {PaymentMethod.Card}
                </button>
              </div>
            </div>

            <button type="submit" className="md:col-span-2 bg-ios-blue text-white font-semibold py-3 rounded-lg hover:bg-opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
              <PlusIcon className="w-5 h-5" />
              Добавить
            </button>
          </form>
        </div>

        {/* Sales List */}
        <div>
          {shift.sales.length > 0 ? (
            <div className="bg-ios-secondary-bg-light dark:bg-ios-secondary-bg-dark rounded-2xl overflow-hidden shadow-sm">
                {shift.sales.map((sale, index) => (
                    <SaleItem
                      key={sale.id}
                      sale={sale}
                      onDelete={handleDeleteSale}
                      onEdit={handleSelectSaleToEdit}
                      isFirst={index === 0}
                      isLast={index === shift.sales.length - 1}
                    />
                ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 bg-ios-secondary-bg-light dark:bg-ios-secondary-bg-dark rounded-2xl">
              <ReceiptIcon className="w-16 h-16 mx-auto text-ios-gray-400 dark:text-ios-gray-500 mb-4" />
              <h3 className="text-lg font-semibold text-ios-label-light dark:text-ios-label-dark">Продаж пока нет</h3>
              <p className="text-ios-secondary-label-light dark:text-ios-secondary-label-dark mt-1">Добавьте первую продажу, чтобы начать</p>
            </div>
          )}
        </div>
      </main>

      <EndShiftModal 
          isOpen={showEndShiftModal}
          onClose={() => setShowEndShiftModal(false)}
          onShare={handleShareAndEndShift}
          onFinish={handleJustEndShift}
          shift={shift}
          cashTotal={cashTotal}
          cardTotal={cardTotal}
          grandTotal={grandTotal}
      />
      
      <EditSaleModal
        isOpen={!!editingSale}
        onClose={() => setEditingSale(null)}
        onSave={handleUpdateSale}
        sale={editingSale}
      />

      {/* Footer / Summary */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-t border-ios-gray-200 dark:border-ios-gray-600">
        <div className="max-w-4xl mx-auto p-4">
          <div className="grid grid-cols-3 gap-4 text-center mb-4">
            <div>
              <p className="text-xs text-ios-secondary-label-light dark:text-ios-secondary-label-dark">Нал</p>
              <p className="font-bold text-lg">{cashTotal.toLocaleString('ru-RU')}</p>
            </div>
            <div>
              <p className="text-xs text-ios-secondary-label-light dark:text-ios-secondary-label-dark">Безнал</p>
              <p className="font-bold text-lg">{cardTotal.toLocaleString('ru-RU')}</p>
            </div>
            <div>
              <p className="text-xs text-ios-secondary-label-light dark:text-ios-secondary-label-dark">Итог</p>
              <p className="font-bold text-lg text-ios-blue">{grandTotal.toLocaleString('ru-RU')}</p>
            </div>
          </div>
          <button 
            onClick={() => setShowEndShiftModal(true)}
            className="w-full bg-ios-blue text-white font-semibold py-3 rounded-lg hover:bg-opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
            <PowerIcon className="w-5 h-5" />
            Завершить смену
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;