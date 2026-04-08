import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SupportTicket {
  id: string;
  subject: string;
  category: 'order' | 'product' | 'shipping' | 'payment' | 'other';
  priority: 'low' | 'medium' | 'high';
  description: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  email: string;
  createdAt: string;
  updatedAt: string;
  messages: TicketMessage[];
}

export interface TicketMessage {
  id: string;
  author: 'customer' | 'support';
  content: string;
  timestamp: string;
  attachments?: string[];
}

interface SupportStore {
  tickets: SupportTicket[];
  createTicket: (ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'updatedAt' | 'messages' | 'status'>) => SupportTicket;
  getTicket: (id: string) => SupportTicket | undefined;
  updateTicketStatus: (id: string, status: SupportTicket['status']) => void;
  addMessage: (ticketId: string, message: Omit<TicketMessage, 'id' | 'timestamp'>) => void;
  getTickets: (email: string) => SupportTicket[];
}

export const useSupportStore = create<SupportStore>()(
  persist(
    (set, get) => ({
      tickets: [
        {
          id: '1',
          subject: 'Order #ORD-2024-001 not received',
          category: 'order',
          priority: 'high',
          description: 'I ordered a dress but it hasnt arrived yet.',
          status: 'in-progress',
          email: 'test@example.com',
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          messages: [
            {
              id: '1',
              author: 'customer',
              content: 'My order hasnt arrived yet. Can you check the status?',
              timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            },
            {
              id: '2',
              author: 'support',
              content: 'We are looking into this for you. The package is currently in transit.',
              timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            },
          ],
        },
      ],

      createTicket: (ticketData) => {
        const newTicket: SupportTicket = {
          ...ticketData,
          id: Math.random().toString(36).substr(2, 9),
          status: 'open',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          messages: [],
        };

        set((state) => ({
          tickets: [...state.tickets, newTicket],
        }));

        return newTicket;
      },

      getTicket: (id) => {
        return get().tickets.find((t) => t.id === id);
      },

      updateTicketStatus: (id, status) => {
        set((state) => ({
          tickets: state.tickets.map((t) =>
            t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t
          ),
        }));
      },

      addMessage: (ticketId, messageData) => {
        set((state) => ({
          tickets: state.tickets.map((t) => {
            if (t.id === ticketId) {
              return {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    ...messageData,
                    id: Math.random().toString(36).substr(2, 9),
                    timestamp: new Date().toISOString(),
                  },
                ],
                updatedAt: new Date().toISOString(),
              };
            }
            return t;
          }),
        }));
      },

      getTickets: (email) => {
        return get().tickets.filter((t) => t.email === email);
      },
    }),
    {
      name: 'support-storage',
    }
  )
);
