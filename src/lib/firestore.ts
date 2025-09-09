
import { db } from './firebase';
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from 'firebase/firestore';
import type { Client, Payment } from './types';
import { addDays } from 'date-fns';

const CLIENTS_COLLECTION = 'clients';

// Type for new client data, excluding the ID
export type NewClientData = Omit<Client, 'id'>;

// GET all clients
export async function getClients(): Promise<Client[]> {
  const clientsCollection = collection(db, CLIENTS_COLLECTION);
  const q = query(clientsCollection, orderBy('name', 'asc'));
  const clientSnapshot = await getDocs(q);
  const clientList = clientSnapshot.docs.map((doc) => {
    const data = doc.data() as Omit<Client, 'id'>;
    return {
      id: doc.id,
      ...data,
    };
  });
  return clientList;
}

// GET client by ID
export async function getClientById(id: string): Promise<Client | null> {
  const clientDocRef = doc(db, CLIENTS_COLLECTION, id);
  const clientSnapshot = await getDoc(clientDocRef);
  if (clientSnapshot.exists()) {
    const data = clientSnapshot.data() as Omit<Client, 'id'>;
    return {
      id: clientSnapshot.id,
      ...data,
    };
  } else {
    return null;
  }
}

// ADD a new client
export async function addClient(clientData: NewClientData): Promise<string> {
  const clientsCollection = collection(db, CLIENTS_COLLECTION);
  const docRef = await addDoc(clientsCollection, clientData);
  return docRef.id;
}

// UPDATE a client
export async function updateClient(
  id: string,
  clientData: Partial<NewClientData>
): Promise<void> {
  const clientDocRef = doc(db, CLIENTS_COLLECTION, id);
  await updateDoc(clientDocRef, clientData);
}

// ADD a payment to a client's history and reset the billing cycle
export async function addPaymentToClient(
  id: string,
  newPayment: Payment
): Promise<void> {
  const client = await getClientById(id);
  if (!client) {
    throw new Error('Client not found');
  }

  const paymentDate = new Date(newPayment.date);

  // Recalculate billing cycle from the payment date
  const newStartDate = paymentDate;
  const newCutoffDate = addDays(newStartDate, 30);

  const updatedHistory = [...(client.paymentHistory || []), newPayment];

  await updateDoc(doc(db, CLIENTS_COLLECTION, id), {
    paymentHistory: updatedHistory,
    paymentStatus: 'Pagado',
    startDate: newStartDate.toISOString(),
    cutoffDate: newCutoffDate.toISOString(),
  });
}

// DELETE a client
export async function deleteClient(id: string): Promise<void> {
  const clientDocRef = doc(db, CLIENTS_COLLECTION, id);
  await deleteDoc(clientDocRef);
}
