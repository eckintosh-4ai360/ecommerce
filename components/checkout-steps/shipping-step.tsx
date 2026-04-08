'use client';

import { useState } from 'react';
import { useCheckoutStore } from '@/lib/store/checkout-store';
import { Button } from '@/components/ui/button';

export function ShippingStep() {
  const [useSameAddress, setUseSameAddress] = useState(true);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    streetLine2: '',
    city: '',
    region: '',
    postalCode: '',
    country: 'Ghana',
  });

  const setShippingAddress = useCheckoutStore((state) => state.setShippingAddress);
  const nextStep = useCheckoutStore((state) => state.nextStep);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShippingAddress(formData as any);
    nextStep();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Shipping Address</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">First Name *</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="John"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Last Name *</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Doe"
            />
          </div>
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Phone *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="+233 50 000 0000"
            />
          </div>
        </div>

        {/* Street */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Street Address *</label>
          <input
            type="text"
            name="street"
            value={formData.street}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="123 Main Street"
          />
        </div>

        {/* Street Line 2 */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Apartment, Suite, etc. (optional)</label>
          <input
            type="text"
            name="streetLine2"
            value={formData.streetLine2}
            onChange={handleChange}
            className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="Apartment or suite"
          />
        </div>

        {/* City & Region */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">City *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Accra"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Region *</label>
            <input
              type="text"
              name="region"
              value={formData.region}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Greater Accra"
            />
          </div>
        </div>

        {/* Postal & Country */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Postal Code *</label>
            <input
              type="text"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="00233"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Country *</label>
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="Ghana">Ghana</option>
              <option value="Nigeria">Nigeria</option>
              <option value="Ivory Coast">Ivory Coast</option>
              <option value="Senegal">Senegal</option>
              <option value="Kenya">Kenya</option>
            </select>
          </div>
        </div>

        {/* Shipping Methods */}
        <div className="mt-8 pt-6 border-t border-border">
          <h3 className="text-sm font-semibold text-foreground mb-4">Shipping Method</h3>
          <div className="space-y-3">
            <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/30">
              <input type="radio" name="shipping" value="standard" defaultChecked className="mr-3" />
              <div className="flex-1">
                <p className="font-medium text-foreground">Standard Shipping</p>
                <p className="text-sm text-muted-foreground">5-7 business days</p>
              </div>
              <span className="font-medium text-foreground">₵0.00</span>
            </label>
            <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/30">
              <input type="radio" name="shipping" value="express" className="mr-3" />
              <div className="flex-1">
                <p className="font-medium text-foreground">Express Shipping</p>
                <p className="text-sm text-muted-foreground">2-3 business days</p>
              </div>
              <span className="font-medium text-foreground">₵49.99</span>
            </label>
            <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/30">
              <input type="radio" name="shipping" value="overnight" className="mr-3" />
              <div className="flex-1">
                <p className="font-medium text-foreground">Overnight Shipping</p>
                <p className="text-sm text-muted-foreground">Next business day</p>
              </div>
              <span className="font-medium text-foreground">₵99.99</span>
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-6">
          <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
            Continue to Payment
          </Button>
        </div>
      </form>
    </div>
  );
}
