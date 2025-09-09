
'use client';

import { useState, useEffect } from 'react';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import type { Client, PaymentStatus } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Antenna,
  Circle,
  Ellipsis,
  Router,
  MessageCircle,
  Search,
} from 'lucide-react';
import { formatInTimeZone } from 'date-fns-tz';
import { es } from 'date-fns/locale';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { EditClientForm } from './edit-client-form';
import { deleteClient, updateClient } from '@/lib/firestore';
import { Input } from '@/components/ui/input';

const StatusBadge = ({ status }: { status: PaymentStatus }) => {
  const color = {
    Pagado: 'text-green-500',
    'No Pagado': 'text-gray-500',
    Vencido: 'text-red-500',
    Pendiente: 'text-yellow-500',
  };

  return (
    <div className="flex justify-center">
      <Circle className={cn('h-3 w-3 fill-current', color[status])} />
    </div>
  );
};

const ConnectionTypeIcon = ({ type }: { type: 'antena' | 'router' }) => {
  if (type === 'antena') {
    return <Antenna className="h-5 w-5 text-muted-foreground" />;
  }
  return <Router className="h-5 w-5 text-muted-foreground" />;
};

export function ClientList({
  initialClients,
}: {
  initialClients: Client[];
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredClients, setFilteredClients] = useState(initialClients);
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null);
  const [clientToEdit, setClientToEdit] = useState<Client | null>(null);

  useEffect(() => {
    setFilteredClients(initialClients);
  }, [initialClients]);

  useEffect(() => {
    const results = initialClients.filter((client) =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredClients(results);
  }, [searchTerm, initialClients]);

  const handleViewClient = (id: string) => {
    router.push(`/clients/${id}`);
  };

  const handleUpdateClient = () => {
    setClientToEdit(null);
    router.refresh();
  };

  const handleUpdateStatus = async (id: string, status: PaymentStatus) => {
    try {
      await updateClient(id, { paymentStatus: status });
      toast({
        title: 'Estado Actualizado',
        description: `El estado del cliente ha sido actualizado a ${status}.`,
      });
      router.refresh();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo actualizar el estado del cliente.',
      });
    }
  };

  const confirmDeleteClient = async () => {
    if (!clientToDelete) return;
    try {
      await deleteClient(clientToDelete.id);
      toast({
        title: 'Cliente Eliminado',
        description: `El cliente ${clientToDelete.name} ha sido eliminado.`,
      });
      setClientToDelete(null);
      router.refresh();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo eliminar el cliente.',
      });
    }
  };

  const handleWhatsAppReminder = (client: Client) => {
    const phone = client.phone.replace(/\D/g, ''); // Remove non-numeric characters
    const message = `Hola ${
      client.name
    },\n\nTe informamos de parte de NetClient que tu factura de servicio de internet por un monto de $${client.planPrice.toFixed(
      2
    )} o al cambio en Bs a la Taza del dia, ha vencido. Tienes un plazo de 3 días para realizar el pago y evitar la suspensión del servicio.\n\nEste es un mensaje automático.`;
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, '_blank');
  };

  const parseDateAsUTC = (dateString: string) => {
    const date = new Date(dateString);
    return new Date(date.valueOf() + date.getTimezoneOffset() * 60 * 1000);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Clientes Registrados</CardTitle>
          <CardDescription>
            Una lista de tus clientes de servicio de internet.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar cliente por nombre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead className="text-right">Precio</TableHead>
                  <TableHead className="text-center">Inicio</TableHead>
                  <TableHead className="text-center">Corte</TableHead>
                  <TableHead className="text-center">Conexión</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.map((client) => (
                  <TableRow key={client.id} className="text-xs">
                    <TableCell
                      className="font-medium cursor-pointer"
                      onClick={() => handleViewClient(client.id)}
                    >
                      {client.name}
                    </TableCell>
                    <TableCell
                      className="cursor-pointer"
                      onClick={() => handleViewClient(client.id)}
                    >
                      {client.servicePlan.replace('Plan ', '')}
                    </TableCell>
                    <TableCell
                      className="text-right font-medium cursor-pointer"
                      onClick={() => handleViewClient(client.id)}
                    >
                      ${client.planPrice.toFixed(2)}
                    </TableCell>
                    <TableCell
                      className="text-center cursor-pointer"
                      onClick={() => handleViewClient(client.id)}
                    >
                      {formatInTimeZone(
                        parseDateAsUTC(client.startDate),
                        'UTC',
                        'dd/MM/yy',
                        {
                          locale: es,
                        }
                      )}
                    </TableCell>
                    <TableCell
                      className="text-center cursor-pointer"
                      onClick={() => handleViewClient(client.id)}
                    >
                      {formatInTimeZone(
                        parseDateAsUTC(client.cutoffDate),
                        'UTC',
                        'dd/MM/yy',
                        { locale: es }
                      )}
                    </TableCell>
                    <TableCell
                      className="flex justify-center cursor-pointer"
                      onClick={() => handleViewClient(client.id)}
                    >
                      <ConnectionTypeIcon type={client.connectionType} />
                    </TableCell>
                    <TableCell
                      className="cursor-pointer"
                      onClick={() => handleViewClient(client.id)}
                    >
                      <StatusBadge status={client.paymentStatus} />
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1 rounded-md hover:bg-muted">
                            <Ellipsis className="h-4 w-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {client.paymentStatus === 'Vencido' && (
                            <>
                              <DropdownMenuItem
                                className="text-green-600 focus:text-green-700"
                                onClick={() => handleWhatsAppReminder(client)}
                              >
                                <MessageCircle className="mr-2 h-4 w-4" />
                                Enviar Recordatorio por WhatsApp
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                            </>
                          )}
                          <DropdownMenuItem
                            onClick={() =>
                              handleUpdateStatus(client.id, 'Pagado')
                            }
                          >
                            Marcar como Pagado
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              handleUpdateStatus(client.id, 'No Pagado')
                            }
                          >
                            Marcar como No Pagado
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              handleUpdateStatus(client.id, 'Pendiente')
                            }
                          >
                            Marcar como Pendiente
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              handleUpdateStatus(client.id, 'Vencido')
                            }
                          >
                            Marcar como Vencido
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => setClientToEdit(client)}
                          >
                            Editar Cliente
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => setClientToDelete(client)}
                          >
                            Eliminar Cliente
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AlertDialog
        open={!!clientToDelete}
        onOpenChange={(open) => !open && setClientToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Esto eliminará permanentemente
              al cliente y todos sus datos asociados.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDeleteClient}>
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {clientToEdit && (
        <EditClientForm
          client={clientToEdit}
          onUpdateClient={handleUpdateClient}
          onOpenChange={(open) => !open && setClientToEdit(null)}
        />
      )}
    </>
  );
}
