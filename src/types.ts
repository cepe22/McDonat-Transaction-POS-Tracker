export interface User {
  id: string;
  name: string;
  username: string;
  role: 'admin' | 'cashier';
  branchId: string | null;
  active: boolean;
}

export interface Branch {
  id: string;
  name: string;
}

export interface PromoTag {
  id: string;
  name: string;
  active: boolean;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  gender: 'Male' | 'Female';
  birthDate: string;
  favoriteBranchId: string;
  notes: string;
  firstVisit: string;
  lastVisit: string;
  totalVisits: number;
  totalSpending: number;
  status: 'New' | 'Active' | 'Loyal' | 'Inactive';
}

export interface Transaction {
  id: string;
  dateTime: string;
  branchId: string;
  cashierId: string;
  cashierName: string;
  customerId: string;
  customerName: string;
  amount: number;
  notes: string;
  promoTagIds: string[];
  type: 'Dine in' | 'Take away' | 'Delivery';
  paymentMethod: 'Cash' | 'QRIS' | 'Debit/Credit' | 'E-wallet';
}
