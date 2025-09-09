
'use client';

import { useEffect, useState } from 'react';
import { addPaymentToClient, getClientById } from '@/lib/firestore';
import { notFound, useParams } from 'next/navigation';
import { Header } from '@/components/layout/header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { UsageDetails } from '@/components/client/usage-details';
import { UsageHistoryChart } from '@/components/client/usage-history-chart';
import { PaymentForm } from '@/components/client/payment-form';
import type { Client, Payment } from '@/lib/types';
import { useRouter } from 'next/navigation';

export default function ClientDetailPage() {
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : '';
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (id) {
      const fetchClient = async () => {
        setLoading(true);
        const clientData = await getClientById(id);
        if (clientData) {
          setClient(clientData);
        }
        setLoading(false);
      };
      fetchClient();
    }
  }, [id]);

  if (loading) {
    return (
      <>
        <Header title="Cargando..." />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="text-center">Cargando datos del cliente...</div>
        </main>
      </>
    );
  }

  if (!client) {
    notFound();
  }

  const handleAddPayment = async (newPayment: Payment) => {
    try {
      await addPaymentToClient(id, newPayment);
      const updatedClient = await getClientById(id);
      if (updatedClient) {
        setClient(updatedClient);
      }
      router.refresh();
    } catch (error) {
      console.error('Failed to add payment: ', error);
    }
  };

  return (
    <>
      <Header title={client.name} isClientPage={true}>
        <Button asChild variant="ghost" size="icon">
          <Link href="/">
            <ArrowLeft className="h-6 w-6 text-primary-foreground" />
            <span className="sr-only">Volver al Panel</span>
          </Link>
        </Button>
      </Header>
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="grid gap-6">
          <UsageDetails client={client} />
          <PaymentForm
            planPrice={client.planPrice}
            onAddPayment={handleAddPayment}
          />
          <UsageHistoryChart paymentData={client.paymentHistory} />
        </div>
      </main>
    </>
  );
}
