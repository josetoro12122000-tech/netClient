import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { DollarSign, Hourglass, Target } from 'lucide-react';

type IncomeSummaryProps = {
  received: number;
  pending: number;
  potential: number;
};

export function IncomeSummary({
  received,
  pending,
  potential,
}: IncomeSummaryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Resumen de Ingresos</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center md:text-left">
          <div className="flex flex-col items-center justify-center md:flex-row md:items-start md:justify-start gap-4 rounded-lg bg-muted p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-primary-foreground shrink-0">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Ingresos totales
              </p>
              <p className="text-2xl font-bold">${received.toFixed(2)}</p>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center md:flex-row md:items-start md:justify-start gap-4 rounded-lg bg-muted p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500 text-primary-foreground shrink-0">
              <Hourglass className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Ingresos Pendientes</p>
              <p className="text-2xl font-bold">${pending.toFixed(2)}</p>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center md:flex-row md:items-start md:justify-start gap-4 rounded-lg bg-muted p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 text-primary-foreground shrink-0">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Potencial Mensual
              </p>
              <p className="text-2xl font-bold">${potential.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
