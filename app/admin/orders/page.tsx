'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, Search, Filter, Download, Printer, FileText } from 'lucide-react';
import { AdminLayout } from '@/components/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  amount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  date: string;
  items: number;
}

const orders: Order[] = [
  {
    id: '1',
    orderNumber: '#1005',
    customer: 'Ama Osei',
    amount: 1234.50,
    status: 'delivered',
    date: '2024-03-05',
    items: 3,
  },
  {
    id: '2',
    orderNumber: '#1004',
    customer: 'Kwame Mensah',
    amount: 856.00,
    status: 'shipped',
    date: '2024-03-04',
    items: 2,
  },
  {
    id: '3',
    orderNumber: '#1003',
    customer: 'Aba Yeboah',
    amount: 2145.00,
    status: 'processing',
    date: '2024-03-03',
    items: 5,
  },
  {
    id: '4',
    orderNumber: '#1002',
    customer: 'Yaw Asante',
    amount: 543.20,
    status: 'pending',
    date: '2024-03-02',
    items: 1,
  },
  {
    id: '5',
    orderNumber: '#1001',
    customer: 'Abena Owusu',
    amount: 1890.75,
    status: 'delivered',
    date: '2024-03-01',
    items: 4,
  },
];

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
};

export default function AdminOrders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.includes(searchQuery) ||
                          order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !statusFilter || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Orders</h1>
            <p className="mt-2 text-muted-foreground">
              Manage and track customer orders
            </p>
          </div>
          <Button className="gap-2">
            <FileText className="h-4 w-4" />
            Generate Report
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by order number or customer..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Status
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button variant="outline" className="gap-2">
              <Printer className="h-4 w-4" />
              Print
            </Button>
          </div>
        </div>

        {/* Orders Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Orders ({filteredOrders.length})</CardTitle>
              <div className="flex gap-2">
                {['pending', 'processing', 'shipped', 'delivered'].map(status => (
                  <Badge
                    key={status}
                    variant={statusFilter === status ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => setStatusFilter(statusFilter === status ? null : status)}
                  >
                    {status}
                  </Badge>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredOrders.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No orders found matching your filters.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-medium text-foreground">Order</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Customer</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Items</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                        <td className="py-4 px-4">
                          <Link href={`/orders/${order.orderNumber}`} className="font-medium text-primary hover:underline">
                            {order.orderNumber}
                          </Link>
                        </td>
                        <td className="py-4 px-4 text-foreground">{order.customer}</td>
                        <td className="py-4 px-4 text-muted-foreground">{order.items}</td>
                        <td className="py-4 px-4 text-foreground font-medium">₵{order.amount.toFixed(2)}</td>
                        <td className="py-4 px-4">
                          <Badge className={`capitalize ${
                            statusColors[order.status as keyof typeof statusColors]
                          }`}>
                            {order.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-4 text-muted-foreground text-sm">
                          {new Date(order.date).toLocaleDateString()}
                        </td>
                        <td className="py-4 px-4 flex gap-2">
                          <Button size="sm" variant="ghost" className="gap-2 h-8">
                            <Eye className="h-4 w-4" />
                            View
                          </Button>
                          <Button size="sm" variant="ghost" className="h-8">
                            <Printer className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
