
import { ClientList } from '@/components/dashboard/client-list';
import { Header } from '@/components/layout/header';
import { ClientForm } from '@/components/dashboard/client-form';
import { Separator } from '@/components/ui/separator';
import { getClients } from '@/lib/firestore';
import type { Client } from '@/lib/types';
import { IncomeSummary } from '@/components/dashboard/income-summary';
import { MonthlyIncomeChart } from '@/components/dashboard/monthly-income-chart';
import { format, startOfYear, getMonth } from 'date-fns';
import { es } from 'date-fns/locale';

export default async function Home() {
  const clients: Client[] = await getClients();

  const totalPotentialIncome = clients.reduce(
    (acc, client) => acc + client.planPrice,
    0
  );

  const totalReceivedIncome = clients.reduce((acc, client) => {
    const clientTotal = client.paymentHistory.reduce(
      (paymentAcc, payment) => paymentAcc + payment.amount,
      0
    );
    return acc + clientTotal;
  }, 0);

  const pendingIncome = clients.reduce((acc, client) => {
    if (
      client.paymentStatus === 'No Pagado' ||
      client.paymentStatus === 'Pendiente' ||
      client.paymentStatus === 'Vencido'
    ) {
      return acc + client.planPrice;
    }
    return acc;
  }, 0);

  const processChartData = () => {
    const monthlyData: { [key: number]: number } = {};
    const currentYear = new Date().getFullYear();
    const startOfCurrentYear = startOfYear(new Date());

    for (const client of clients) {
      for (const payment of client.paymentHistory) {
        const paymentDate = new Date(payment.date);
        if (paymentDate >= startOfCurrentYear) {
          const monthIndex = getMonth(paymentDate); // 0 for Jan, 1 for Feb, etc.
          monthlyData[monthIndex] =
            (monthlyData[monthIndex] || 0) + payment.amount;
        }
      }
    }

    const chartData = Array.from({ length: 12 }, (_, i) => {
      const monthDate = new Date(currentYear, i, 1);
      const monthName = format(monthDate, 'MMM', { locale: es });
      return {
        month: monthName.charAt(0).toUpperCase() + monthName.slice(1),
        total: monthlyData[i] || 0,
      };
    });

    return chartData;
  };

  const chartData = processChartData();

  return (
    <>
      <Header title="NetClient" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl space-y-8">
          <IncomeSummary
            received={totalReceivedIncome}
            pending={pendingIncome}
            potential={totalPotentialIncome}
          />
          <MonthlyIncomeChart data={chartData} />
          <ClientForm />
          <Separator />
          <ClientList initialClients={clients} />
        </div>
      </main>
    </>
  );
}
