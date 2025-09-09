
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { Client, PaymentStatus } from '@/lib/types';
import { Circle } from 'lucide-react';

const StatusBadge = ({ status }: { status: PaymentStatus }) => {
  const color = {
    Pagado: 'text-green-500',
    'No Pagado': 'text-gray-500',
    Vencido: 'text-red-500',
    Pendiente: 'text-yellow-500',
  };

  return (
    <div className="flex items-center gap-2">
      <Circle className={cn('h-3 w-3 fill-current', color[status])} />
      <span className="text-sm font-semibold">{status}</span>
    </div>
  );
};

export function UsageDetails({ client }: { client: Client }) {
  return (
    <Card>
      <CardHeader className="pb-4 pt-5">
        <CardTitle className="text-xl">Resumen del Cliente</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xs font-medium text-muted-foreground">
              Plan de Servicio
            </h3>
            <p className="text-sm font-semibold">
              {client.servicePlan} - ${client.planPrice}/mes
            </p>
          </div>
          <div>
            <h3 className="text-xs font-medium text-muted-foreground">
              Estado de Pago
            </h3>
            <StatusBadge status={client.paymentStatus} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
