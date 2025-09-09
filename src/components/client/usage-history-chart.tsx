
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import type { Payment } from '@/lib/types';
import { formatInTimeZone } from 'date-fns-tz';
import { es } from 'date-fns/locale';
import { CheckCircle } from 'lucide-react';

type UsageHistoryChartProps = {
  paymentData: Payment[];
};

export function UsageHistoryChart({ paymentData }: UsageHistoryChartProps) {
  const paidPayments = paymentData.filter(
    (payment) => payment.status === 'Pagado'
  );

  const parseDateAsUTC = (dateString: string) => {
    const date = new Date(dateString);
    return new Date(date.valueOf() + date.getTimezoneOffset() * 60 * 1000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historial de Pagos</CardTitle>
        <CardDescription>
          Registro de los pagos realizados por el cliente.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead className="text-right">Monto</TableHead>
                <TableHead className="text-right">Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paidPayments
                .sort(
                  (a, b) =>
                    new Date(b.date).getTime() - new Date(a.date).getTime()
                )
                .map((payment, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      {formatInTimeZone(
                        parseDateAsUTC(payment.date),
                        'UTC',
                        'dd/MM/yyyy',
                        {
                          locale: es,
                        }
                      )}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      ${payment.amount.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2 text-green-500">
                        <CheckCircle className="h-4 w-4" />
                        <span>Pagado</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
