export type Payment = {
  date: string;
  amount: number;
  status: 'Pagado' | 'No Pagado' | 'Vencido';
};

export type PaymentStatus = 'Pagado' | 'No Pagado' | 'Vencido' | 'Pendiente';

export type Client = {
  id: string;
  name: string;
  phone: string;
  connectionType: 'antena' | 'router';
  servicePlan: string; // Changed from specific plans to string
  planPrice: number;
  paymentStatus: PaymentStatus;
  startDate: string;
  cutoffDate: string;
  paymentHistory: Payment[];
};

export type Plan = {
  id: string;
  name: string;
  price: number;
};
