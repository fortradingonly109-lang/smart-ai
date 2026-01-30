export interface User {
  id: string;
  username: string;
  role: 'user' | 'admin';
  balance: number;
  status: 'new' | 'pending_fee' | 'active'; // 'new' needs to pay $50, 'pending_fee' sent proof, 'active' approved
  investments: Investment[];
  transactions: Transaction[];
}

export interface Investment {
  id: string;
  planId: string;
  amount: number;
  startDate: string;
  status: 'active' | 'completed';
}

export interface Transaction {
  id: string;
  type: 'fee' | 'deposit' | 'withdrawal';
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  method: string; // BTC, GiftCard, etc.
  proof?: string; // Screenshot URL/mock
  date: string;
  details?: string; // Gift card code etc.
}

export interface Plan {
  id: string;
  name: string;
  min: number;
  roi: string;
  duration: string;
}
