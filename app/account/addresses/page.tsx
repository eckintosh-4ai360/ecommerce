'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Edit, Trash2, Check } from 'lucide-react';
import { useAuthStore } from '@/lib/store/auth-store';
import { AccountLayout } from '@/components/account-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Address } from '@/lib/types';

export default function AddressesPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    street: '',
    streetLine2: '',
    city: '',
    region: '',
    postalCode: '',
    country: 'Ghana',
    phone: '',
    isDefault: false,
  });

  useEffect(() => {
    if (!user) {
      router.push('/login');
    } else {
      // Load mock addresses
      const mockAddresses: Address[] = [
        {
          id: '1',
          userId: user.id,
          firstName: user.name.split(' ')[0],
          lastName: user.name.split(' ')[1] || '',
          street: '123 Main Street',
          streetLine2: 'Apt 4B',
          city: 'Accra',
          region: 'Greater Accra',
          postalCode: '00233',
          country: 'Ghana',
          phone: '+233 24 123 4567',
          isDefault: true,
          createdAt: new Date().toISOString(),
        },
      ];
      setAddresses(mockAddresses);
    }
  }, [user, router]);

  if (!user) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      setAddresses((prev) =>
        prev.map((addr) =>
          addr.id === editingId
            ? { ...addr, ...formData }
            : { ...addr, isDefault: !formData.isDefault ? addr.isDefault : false }
        )
      );
      setEditingId(null);
    } else {
      const newAddress: Address = {
        ...formData,
        id: Date.now().toString(),
        userId: user.id,
        createdAt: new Date().toISOString(),
      };
      setAddresses((prev) =>
        formData.isDefault
          ? [newAddress, ...prev.map((a) => ({ ...a, isDefault: false }))]
          : [newAddress, ...prev]
      );
    }

    resetForm();
    setIsEditing(false);
  };

  const handleEdit = (address: Address) => {
    setFormData({
      firstName: address.firstName,
      lastName: address.lastName,
      street: address.street,
      streetLine2: address.streetLine2 || '',
      city: address.city,
      region: address.region,
      postalCode: address.postalCode,
      country: address.country,
      phone: address.phone || '',
      isDefault: address.isDefault,
    });
    setEditingId(address.id);
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    setAddresses((prev) => prev.filter((addr) => addr.id !== id));
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      street: '',
      streetLine2: '',
      city: '',
      region: '',
      postalCode: '',
      country: 'Ghana',
      phone: '',
      isDefault: false,
    });
  };

  return (
    <AccountLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Addresses</h1>
            <p className="mt-2 text-muted-foreground">
              Manage your saved addresses for faster checkout.
            </p>
          </div>
          <Button
            onClick={() => {
              setIsEditing(true);
              resetForm();
            }}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Address
          </Button>
        </div>

        {isEditing && (
          <Card>
            <CardHeader>
              <CardTitle>
                {editingId ? 'Edit Address' : 'Add New Address'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <Input
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />
                  <Input
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <Input
                  name="street"
                  placeholder="Street Address"
                  value={formData.street}
                  onChange={handleInputChange}
                  required
                />

                <Input
                  name="streetLine2"
                  placeholder="Apartment, suite, etc. (optional)"
                  value={formData.streetLine2}
                  onChange={handleInputChange}
                />

                <div className="grid gap-6 sm:grid-cols-2">
                  <Input
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                  />
                  <Input
                    name="region"
                    placeholder="Region/State"
                    value={formData.region}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <Input
                    name="postalCode"
                    placeholder="Postal Code"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    required
                  />
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="Ghana">Ghana</option>
                    <option value="Nigeria">Nigeria</option>
                    <option value="Côte d'Ivoire">Côte d'Ivoire</option>
                  </select>
                </div>

                <Input
                  name="phone"
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                />

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="isDefault"
                    checked={formData.isDefault}
                    onChange={handleInputChange}
                    className="h-4 w-4 rounded border-border"
                  />
                  <span className="text-sm text-foreground">Set as default address</span>
                </label>

                <div className="flex gap-4">
                  <Button type="submit" className="min-w-32">
                    {editingId ? 'Update' : 'Add'} Address
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsEditing(false);
                      setEditingId(null);
                      resetForm();
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-4">
          {addresses.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No addresses saved yet.</p>
                <Button
                  variant="link"
                  onClick={() => setIsEditing(true)}
                  className="mt-2"
                >
                  Add your first address
                </Button>
              </CardContent>
            </Card>
          ) : (
            addresses.map((address) => (
              <Card key={address.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <p className="font-semibold text-foreground">
                          {address.firstName} {address.lastName}
                        </p>
                        {address.isDefault && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                            <Check className="h-3 w-3" />
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {address.street}
                        {address.streetLine2 && `, ${address.streetLine2}`}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {address.city}, {address.region} {address.postalCode}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {address.country}
                      </p>
                      {address.phone && (
                        <p className="text-sm text-muted-foreground">
                          {address.phone}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEdit(address)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(address.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </AccountLayout>
  );
}
