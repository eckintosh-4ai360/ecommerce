'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = {
  title: 'Help & Support - Eckintosh',
  description: 'Get answers to common questions and contact our support team.',
};

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: '1',
    question: 'How long does shipping take?',
    answer:
      'We offer standard shipping (3-5 business days) and express shipping (1-2 business days). Shipping times are calculated from the order date and may vary by location.',
  },
  {
    id: '2',
    question: 'What is your return policy?',
    answer:
      'We offer a 30-day return policy on most items. Products must be in original condition with all tags attached. Simply initiate a return request from your account, and we will provide a prepaid shipping label.',
  },
  {
    id: '3',
    question: 'Do you offer international shipping?',
    answer:
      'Currently, we only ship within Ghana. However, we are working on expanding our shipping options. Check back soon for updates!',
  },
  {
    id: '4',
    question: 'How do I track my order?',
    answer:
      'Once your order ships, you will receive a tracking number via email. You can use this number to track your package in real-time from our website or the carrier website.',
  },
  {
    id: '5',
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit cards (Visa, Mastercard), debit cards, and mobile money payments. All transactions are securely processed.',
  },
  {
    id: '6',
    question: 'How can I modify or cancel my order?',
    answer:
      'Orders can be modified within 1 hour of placement. After that, you can cancel the order and receive a full refund. Contact our support team for assistance.',
  },
];

export default function HelpPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Help & Support</h1>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions or contact our support team
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 mb-12">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <p className="font-semibold text-foreground mb-2">Available Support</p>
                <p className="text-sm text-muted-foreground">
                  We're here to help you whenever you need us
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">&lt;2hrs</div>
                <p className="font-semibold text-foreground mb-2">Response Time</p>
                <p className="text-sm text-muted-foreground">
                  Quick and helpful responses to your inquiries
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <p className="font-semibold text-foreground mb-2">Satisfaction</p>
                <p className="text-sm text-muted-foreground">
                  We're committed to your satisfaction
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 mb-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-foreground mb-6">Frequently Asked Questions</h2>

            <div className="space-y-3">
              {faqItems.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <button
                    onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                    className="w-full flex items-center justify-between p-6 hover:bg-muted/50 transition-colors"
                  >
                    <h3 className="font-semibold text-foreground text-left">{item.question}</h3>
                    <ChevronDown
                      className={`h-5 w-5 text-muted-foreground flex-shrink-0 ml-4 transition-transform ${
                        expandedId === item.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {expandedId === item.id && (
                    <div className="px-6 pb-6 text-muted-foreground border-t border-border">
                      {item.answer}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>

          <div>
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <a href="/pages/shipping-policy" className="block text-primary hover:underline">
                  Shipping Policy
                </a>
                <a href="/pages/return-policy" className="block text-primary hover:underline">
                  Return Policy
                </a>
                <a href="/pages/about-us" className="block text-primary hover:underline">
                  About Us
                </a>
                <a href="#" className="block text-primary hover:underline">
                  Privacy Policy
                </a>
                <a href="#" className="block text-primary hover:underline">
                  Terms of Service
                </a>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Still Have Questions?</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
