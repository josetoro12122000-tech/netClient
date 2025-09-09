
'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { Client } from '@/lib/types';
import { useEffect } from 'react';
import { updateClient } from '@/lib/firestore';
import { internetPlans } from '@/lib/plans';

const editClientFormSchema = z.object({
  name: z.string().min(3, 'El nombre es demasiado corto'),
  phone: z.string().min(7, 'El número de teléfono no es válido'),
  connectionType: z.enum(['antena', 'router']),
  internetPlanId: z.string({ required_error: 'Por favor selecciona un plan.' }),
});

type EditClientFormValues = z.infer<typeof editClientFormSchema>;

type EditClientFormProps = {
  client: Client;
  onUpdateClient: () => void;
  onOpenChange: (open: boolean) => void;
};

export function EditClientForm({
  client,
  onUpdateClient,
  onOpenChange,
}: EditClientFormProps) {
  const { toast } = useToast();
  const form = useForm<EditClientFormValues>({
    resolver: zodResolver(editClientFormSchema),
  });

  useEffect(() => {
    if (client) {
      const currentPlan = internetPlans.find(
        (p) => p.name === client.servicePlan
      );
      form.reset({
        name: client.name,
        phone: client.phone,
        connectionType: client.connectionType,
        internetPlanId: currentPlan?.id,
      });
    }
  }, [client, form]);

  const onSubmit = async (data: EditClientFormValues) => {
    const selectedPlan = internetPlans.find(
      (plan) => plan.id === data.internetPlanId
    );
    if (!selectedPlan) return;

    const clientDataToUpdate = {
      name: data.name,
      phone: data.phone,
      connectionType: data.connectionType,
      servicePlan: selectedPlan.name,
      planPrice: selectedPlan.price,
    };

    try {
      await updateClient(client.id, clientDataToUpdate);
      onUpdateClient();
      toast({
        title: 'Cliente Actualizado',
        description: `Los datos de ${data.name} han sido actualizados.`,
      });
    } catch (error) {
      console.error('Error updating client:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudieron actualizar los datos del cliente.',
      });
    }
  };

  return (
    <Dialog open={!!client} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Editar Cliente</DialogTitle>
          <DialogDescription>
            Realiza cambios en los datos del cliente. Haz clic en guardar cuando
            hayas terminado.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre completo</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: Alicia Johnson" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Teléfono</FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder="Ej: 555-123-4567"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="connectionType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de conexión</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un tipo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="antena">Antena</SelectItem>
                        <SelectItem value="router">Router</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="internetPlanId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Plan de internet</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un plan" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {internetPlans.map((plan) => (
                          <SelectItem key={plan.id} value={plan.id}>
                            {plan.name} - ${plan.price}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <Button type="submit">Guardar Cambios</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
