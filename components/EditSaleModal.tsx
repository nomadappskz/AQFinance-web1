import React, { useState, useEffect } from 'react';
import { Sale, ProductType, PaymentMethod } from '../types';

interface EditSaleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (sale: Sale) => void;
  sale: Sale | null;
}

const PRODUCTS = Object.values(ProductType);

export const EditSaleModal: React.FC<EditSaleModalProps> = ({ isOpen, onClose, onSave, sale }) => {
  const [product, setProduct] = useState<ProductType>(ProductType.Earrings);
  const [price, setPrice] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.Cash);

  useEffect(() => {
    if (sale) {
      setProduct(sale.product);
      setPrice(String(sale.price));
      setPaymentMethod(sale.paymentMethod);
    }
  }, [sale]);

  if (!isOpen || !sale) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const priceValue = parseFloat(price);
    if (isNaN(priceValue) || priceValue <= 0) return;

    onSave({
      ...sale,
      product,
      price: priceValue,
      paymentMethod,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xl flex items-center justify-center p-4 z-50">
      <div className="bg-ios-secondary-bg-light dark:bg-ios-secondary-bg-dark rounded-2xl p-6 md:p-8 shadow-2xl w-full max-w-sm transform transition-all">
        <h2 className="text-2xl font-bold text-center mb-6 text-ios-label-light dark:text-ios-label-dark">Изменить продажу</h2>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="edit-product" className="text-sm font-medium text-ios-secondary-label-light dark:text-ios-secondary-label-dark">Товар</label>
              <select
                id="edit-product"
                value={product}
                onChange={(e) => setProduct(e.target.value as ProductType)}
                className="mt-1 w-full p-3 bg-ios-bg-light dark:bg-ios-tertiary-bg-dark border border-ios-gray-300 dark:border-ios-gray-600 rounded-lg focus:ring-2 focus:ring-ios-blue focus:border-transparent transition"
              >
                {PRODUCTS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="edit-price" className="text-sm font-medium text-ios-secondary-label-light dark:text-ios-secondary-label-dark">Цена</label>
              <input
                id="edit-price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-1 w-full p-3 bg-ios-bg-light dark:bg-ios-tertiary-bg-dark border border-ios-gray-300 dark:border-ios-gray-600 rounded-lg focus:ring-2 focus:ring-ios-blue focus:border-transparent transition"
                placeholder="0.00"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-ios-secondary-label-light dark:text-ios-secondary-label-dark">Метод оплаты</label>
              <div className="mt-1 w-full flex bg-ios-bg-light dark:bg-ios-tertiary-bg-dark rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => setPaymentMethod(PaymentMethod.Cash)}
                  className={`w-1/2 py-2 rounded-md text-sm font-semibold transition-colors ${paymentMethod === PaymentMethod.Cash ? 'bg-white dark:bg-ios-gray-500 text-ios-blue dark:text-white' : 'text-ios-secondary-label-light dark:text-ios-secondary-label-dark'}`}
                >
                  {PaymentMethod.Cash}
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod(PaymentMethod.Card)}
                  className={`w-1/2 py-2 rounded-md text-sm font-semibold transition-colors ${paymentMethod === PaymentMethod.Card ? 'bg-white dark:bg-ios-gray-500 text-ios-blue dark:text-white' : 'text-ios-secondary-label-light dark:text-ios-secondary-label-dark'}`}
                >
                  {PaymentMethod.Card}
                </button>
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-8">
            <button
                type="button"
                onClick={onClose}
                className="w-full bg-ios-gray-200 dark:bg-ios-tertiary-bg-dark text-ios-label-light dark:text-ios-label-dark font-semibold py-3 rounded-lg hover:bg-opacity-90 active:scale-95 transition-all"
            >
                Отмена
            </button>
            <button
                type="submit"
                className="w-full bg-ios-blue text-white font-semibold py-3 rounded-lg hover:bg-opacity-90 active:scale-95 transition-all"
            >
                Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
