'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNotificationStore } from '@/lib/store/notification-store';
import { useSupportStore } from '@/lib/store/support-store';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'other',
    subject: '',
    message: '',
  });

  const addNotification = useNotificationStore((state) => state.addNotification);
  const createTicket = useSupportStore((state) => state.createTicket);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      addNotification({
        type: 'error',
        title: 'Missing Fields',
        message: 'Please fill in all required fields',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const ticket = createTicket({
        subject: formData.subject,
        category: formData.category as any,
        priority: 'medium',
        description: formData.message,
        email: formData.email,
      });

      addNotification({
        type: 'success',
        title: 'Support Ticket Created',
        message: `Your ticket #${ticket.id} has been created. We'll respond shortly.`,
      });

      setFormData({
        name: '',
        email: '',
        category: 'other',
        subject: '',
        message: '',
      });
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Error',
        message: 'Failed to create support ticket. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Get in Touch</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
                Full Name *
              </label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
                Email Address *
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-foreground mb-1">
              Category *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="order">Order Issue</option>
              <option value="product">Product Question</option>
              <option value="shipping">Shipping Question</option>
              <option value="payment">Payment Issue</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-1">
              Subject *
            </label>
            <Input
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What is this about?"
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Please describe your issue in detail..."
              rows={6}
              className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              required
            />
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">
            Need immediate help? Contact our support team:
          </p>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:support@Eckintosh.com" className="text-primary hover:underline">
                support@Eckintosh.com
              </a>
            </p>
            <p>
              <strong>Phone:</strong>{' '}
              <a href="tel:+233123456789" className="text-primary hover:underline">
                +233 1 234 56789
              </a>
            </p>
            <p>
              <strong>Hours:</strong> Monday - Friday, 9AM - 6PM GMT
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
