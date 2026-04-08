'use client';

import { useState } from 'react';
import { useCheckoutStore } from '@/lib/store/checkout-store';
import { Button } from '@/components/ui/button';

export function PaymentStep() {
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
  });

  const [billingAddressSame, setBillingAddressSame] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank'>('card');

  const setPaymentMethod = useCheckoutStore((state) => state.setPaymentMethod);
  const nextStep = useCheckoutStore((state) => state.nextStep);
  const previousStep = useCheckoutStore((state) => state.previousStep);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPaymentData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentMethod(paymentMethod);
    nextStep();
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.replace(/(\d{4})/g, '$1 ').trim();
    return formatted;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Payment Method</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Payment Method Selection */}
        <div className="space-y-3">
          <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/30">
            <input
              type="radio"
              name="paymentMethod"
              value="card"
              checked={paymentMethod === 'card'}
              onChange={(e) => setPaymentMethod(e.target.value as 'card' | 'bank')}
              className="mr-3"
            />
            <div>
              <p className="font-medium text-foreground">Credit or Debit Card</p>
              <p className="text-sm text-muted-foreground">Visa, Mastercard, American Express</p>
            </div>
          </label>

          <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/30">
            <input
              type="radio"
              name="paymentMethod"
              value="bank"
              checked={paymentMethod === 'bank'}
              onChange={(e) => setPaymentMethod(e.target.value as 'card' | 'bank')}
              className="mr-3"
            />
            <div>
              <p className="font-medium text-foreground">Bank Transfer</p>
              <p className="text-sm text-muted-foreground">Direct bank transfer (slower)</p>
            </div>
          </label>
        </div>

        {/* Card Payment Form */}
        {paymentMethod === 'card' && (
          <div className="space-y-4 p-4 bg-muted/20 rounded-lg border border-border">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Cardholder Name *</label>
              <input
                type="text"
                name="cardName"
                value={paymentData.cardName}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Card Number *</label>
              <input
                type="text"
                name="cardNumber"
                value={formatCardNumber(paymentData.cardNumber)}
                onChange={(e) =>
                  setPaymentData((prev) => ({ ...prev, cardNumber: e.target.value.replace(/\s/g, '') }))
                }
                required
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="4242 4242 4242 4242"
                maxLength={19}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Expiry Date *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    name="expiryMonth"
                    value={paymentData.expiryMonth}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="MM"
                    maxLength={2}
                  />
                  <span className="flex items-center text-foreground">/</span>
                  <input
                    type="text"
                    name="expiryYear"
                    value={paymentData.expiryYear}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="YY"
                    maxLength={2}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">CVV *</label>
                <input
                  type="text"
                  name="cvv"
                  value={paymentData.cvv}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="123"
                  maxLength={4}
                />
              </div>
            </div>

            {/* Billing Address */}
            <div className="mt-4 pt-4 border-t border-border">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={billingAddressSame}
                  onChange={(e) => setBillingAddressSame(e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm font-medium text-foreground">Billing address same as shipping</span>
              </label>
            </div>
          </div>
        )}

        {/* Bank Transfer Info */}
        {paymentMethod === 'bank' && (
          <div className="p-4 bg-muted/20 rounded-lg border border-border">
            <h3 className="font-semibold text-foreground mb-3">Bank Transfer Details</h3>
            <div className="space-y-2 text-sm">
              <p><span className="font-medium">Bank Name:</span> Eckintosh Financial Bank</p>
              <p><span className="font-medium">Account Number:</span> 1234567890</p>
              <p><span className="font-medium">Routing Number:</span> 987654321</p>
              <p className="text-muted-foreground mt-4">
                Please use your order number as the reference. Payment must be received within 24 hours.
              </p>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3 pt-6">
          <Button
            type="button"
            onClick={previousStep}
            variant="outline"
            className="flex-1"
          >
            Back
          </Button>
          <Button
            type="submit"
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Review Order
          </Button>
        </div>
      </form>
    </div>
  );
}
