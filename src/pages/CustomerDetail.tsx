import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  Phone, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  Receipt, 
  Tag, 
  UserCircle,
  Clock,
  Activity,
  Edit2
} from 'lucide-react';
import { Customer, Transaction, PromoTag, Branch } from '../types';
import { formatCurrency, formatDate, cn } from '../lib/utils';

export default function CustomerDetail() {
  const { id } = useParams();
  const [customer, setCustomer] = useState<(Customer & { transactions: Transaction[] }) | null>(null);
  const [promoTags, setPromoTags] = useState<PromoTag[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [custRes, promoRes, branchRes] = await Promise.all([
          fetch(`/api/customers/${id}`),
          fetch('/api/promo-tags'),
          fetch('/api/branches')
        ]);
        setCustomer(await custRes.json());
        setPromoTags(await promoRes.json());
        setBranches(await branchRes.json());
      } catch (err) {
        console.error('Failed to fetch data', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (isLoading) return <div>Loading customer details...</div>;
  if (!customer) return <div>Customer not found.</div>;

  const getPromoTagName = (pid: string) => promoTags.find(p => p.id === pid)?.name || pid;
  const getBranchName = (bid: string) => branches.find(b => b.id === bid)?.name || bid;

  return (
    <div className="space-y-8">
      <Link to="/customers" className="inline-flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors font-medium">
        <ChevronLeft className="w-5 h-5" />
        Back to Customers
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm text-center">
            <div className="w-24 h-24 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
              {customer.name.charAt(0)}
            </div>
            <h2 className="text-2xl font-bold text-gray-900">{customer.name}</h2>
            <p className="text-gray-500 mb-4">{customer.phone}</p>
            <span className={cn(
              "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
              customer.status === 'Loyal' ? "bg-purple-100 text-purple-700" :
              customer.status === 'Active' ? "bg-green-100 text-green-700" :
              customer.status === 'New' ? "bg-blue-100 text-blue-700" :
              "bg-gray-100 text-gray-600"
            )}>
              {customer.status}
            </span>

            <div className="mt-8 pt-8 border-t border-gray-100 space-y-4 text-left">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>Fav. Branch: <strong>{getBranchName(customer.favoriteBranchId)}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>Birth Date: <strong>{customer.birthDate}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Clock className="w-4 h-4 text-gray-400" />
                <span>First Visit: <strong>{new Date(customer.firstVisit).toLocaleDateString()}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Activity className="w-4 h-4 text-gray-400" />
                <span>Gender: <strong>{customer.gender}</strong></span>
              </div>
            </div>

            <button className="w-full mt-8 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2">
              <Edit2 className="w-4 h-4" />
              Edit Profile
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Staff Notes</h3>
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100 text-sm text-yellow-800 italic">
              "{customer.notes || 'No notes added yet.'}"
            </div>
          </div>
        </div>

        {/* Stats & History */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <p className="text-sm text-gray-500 font-medium">Total Visits</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{customer.totalVisits}</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <p className="text-sm text-gray-500 font-medium">Total Spending</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(customer.totalSpending)}</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <p className="text-sm text-gray-500 font-medium">Avg. Spending</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(customer.totalSpending / customer.totalVisits || 0)}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-bold">Transaction History</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                  <tr>
                    <th className="px-6 py-3">ID</th>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Branch</th>
                    <th className="px-6 py-3">Amount</th>
                    <th className="px-6 py-3">Promo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {customer.transactions.length === 0 ? (
                    <tr><td colSpan={5} className="px-6 py-10 text-center text-gray-500">No transactions recorded.</td></tr>
                  ) : (
                    customer.transactions.map((t) => (
                      <tr key={t.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{t.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{formatDate(t.dateTime)}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{getBranchName(t.branchId)}</td>
                        <td className="px-6 py-4 text-sm font-bold text-gray-900">{formatCurrency(t.amount)}</td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-1">
                            {t.promoTagIds.map(pid => (
                              <span key={pid} className="px-2 py-0.5 bg-red-50 text-red-600 rounded text-[10px] font-bold uppercase">
                                {getPromoTagName(pid)}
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
        </div>
      </div>
    </div>
  );
}
