import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Receipt, 
  Calendar, 
  MapPin, 
  User,
  CreditCard,
  Tag,
  Loader2
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Transaction, Customer, PromoTag, Branch } from '../types';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { useSearchParams, Link } from 'react-router-dom';

export default function Transactions() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [promoTags, setPromoTags] = useState<PromoTag[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showNewModal, setShowNewModal] = useState(searchParams.get('new') === 'true');

  // Form State
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearch, setCustomerSearch] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedPromoTags, setSelectedPromoTags] = useState<string[]>([]);
  const [type, setType] = useState<'Dine in' | 'Take away' | 'Delivery'>('Dine in');
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'QRIS' | 'Debit/Credit' | 'E-wallet'>('Cash');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [transRes, custRes, promoRes, branchRes] = await Promise.all([
        fetch('/api/transactions'),
        fetch('/api/customers'),
        fetch('/api/promo-tags'),
        fetch('/api/branches')
      ]);
      setTransactions(await transRes.json());
      setCustomers(await custRes.json());
      setPromoTags(await promoRes.json());
      setBranches(await branchRes.json());
    } catch (err) {
      console.error('Failed to fetch data', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer || !amount) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          branchId: user?.branchId || 'b1',
          cashierId: user?.id,
          cashierName: user?.name,
          customerId: selectedCustomer.id,
          customerName: selectedCustomer.name,
          amount: Number(amount),
          notes,
          promoTagIds: selectedPromoTags,
          type,
          paymentMethod
        })
      });

      if (res.ok) {
        setShowNewModal(false);
        setSearchParams({});
        fetchData();
        // Reset form
        setSelectedCustomer(null);
        setAmount('');
        setSelectedPromoTags([]);
        setNotes('');
      }
    } catch (err) {
      alert('Failed to record transaction');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) || 
    c.phone.includes(customerSearch)
  ).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-red-500"
            />
          </div>
        </div>
        <button 
          onClick={() => setShowNewModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          New Transaction
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Date & Time</th>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">Branch</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Payment</th>
                <th className="px-6 py-3">Promo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {isLoading ? (
                <tr><td colSpan={7} className="px-6 py-10 text-center text-gray-500">Loading...</td></tr>
              ) : (
                transactions.map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{t.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{formatDate(t.dateTime)}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{t.customerName}</div>
                      <div className="text-xs text-gray-500">{t.type}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {branches.find(b => b.id === t.branchId)?.name}
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">{formatCurrency(t.amount)}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                        {t.paymentMethod}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {t.promoTagIds.map(pid => (
                          <span key={pid} className="px-2 py-0.5 bg-red-50 text-red-600 rounded text-[10px] font-bold uppercase">
                            {promoTags.find(p => p.id === pid)?.name}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Transaction Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xl font-bold">New Transaction</h3>
              <button onClick={() => { setShowNewModal(false); setSearchParams({}); }} className="text-gray-400 hover:text-gray-600">
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>
            <form className="p-6 space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Customer Selection */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Customer</label>
                  {selectedCustomer ? (
                    <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div>
                        <p className="font-bold text-red-700">{selectedCustomer.name}</p>
                        <p className="text-xs text-red-600">{selectedCustomer.phone}</p>
                      </div>
                      <button type="button" onClick={() => setSelectedCustomer(null)} className="text-red-400 hover:text-red-600">
                        <Plus className="w-5 h-5 rotate-45" />
                      </button>
                    </div>
                  ) : (
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search customer..."
                        value={customerSearch}
                        onChange={(e) => setCustomerSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-red-500"
                      />
                      {customerSearch && (
                        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 overflow-hidden">
                          {filteredCustomers.map(c => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => { setSelectedCustomer(c); setCustomerSearch(''); }}
                              className="w-full px-4 py-2 text-left hover:bg-gray-50 flex flex-col"
                            >
                              <span className="font-medium text-sm">{c.name}</span>
                              <span className="text-xs text-gray-500">{c.phone}</span>
                            </button>
                          ))}
                          <Link to="/customers" className="block w-full px-4 py-2 text-center text-sm text-red-600 font-medium bg-gray-50 hover:bg-gray-100">
                            + Add New Customer
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Amount */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Amount (IDR)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">Rp</span>
                    <input
                      type="number"
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-red-500"
                      placeholder="0"
                    />
                  </div>
                </div>

                {/* Type & Payment */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Order Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Dine in', 'Take away', 'Delivery'].map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setType(t as any)}
                        className={cn(
                          "py-2 text-xs font-bold rounded-lg border transition-colors",
                          type === t ? "bg-red-600 border-red-600 text-white" : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Payment Method</label>
                  <select 
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-red-500"
                  >
                    <option value="Cash">Cash</option>
                    <option value="QRIS">QRIS</option>
                    <option value="Debit/Credit">Debit/Credit</option>
                    <option value="E-wallet">E-wallet</option>
                  </select>
                </div>

                {/* Promo Tags */}
                <div className="col-span-2 space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Promo Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {promoTags.filter(p => p.active).map(tag => (
                      <button
                        key={tag.id}
                        type="button"
                        onClick={() => {
                          setSelectedPromoTags(prev => 
                            prev.includes(tag.id) ? prev.filter(id => id !== tag.id) : [...prev, tag.id]
                          );
                        }}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-xs font-bold border transition-colors",
                          selectedPromoTags.includes(tag.id) 
                            ? "bg-red-600 border-red-600 text-white" 
                            : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                        )}
                      >
                        {tag.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-span-2 space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Notes (Optional)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-red-500"
                    placeholder="Add transaction notes..."
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => { setShowNewModal(false); setSearchParams({}); }} 
                  className="px-4 py-2 text-gray-600 font-medium"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting || !selectedCustomer || !amount}
                  className="px-8 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Complete Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
