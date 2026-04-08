'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart3, ShoppingCart, Package, TrendingUp, ArrowUpRight, ArrowDownRight, Eye, Users, AlertCircle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 4000, orders: 240 },
  { month: 'Feb', revenue: 3000, orders: 221 },
  { month: 'Mar', revenue: 2000, orders: 229 },
  { month: 'Apr', revenue: 2780, orders: 200 },
  { month: 'May', revenue: 1890, orders: 229 },
  { month: 'Jun', revenue: 2390, orders: 200 },
];

const categoryData = [
  { name: 'Fashion', value: 4000 },
  { name: 'Electronics', value: 3000 },
  { name: 'Home & Living', value: 2000 },
  { name: 'Beauty', value: 2780 },
  { name: 'Others', value: 1890 },
];

export default function AdminDashboard() {
  const [dateRange] = useState('30days');

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
            <p className="mt-2 text-muted-foreground">
              Welcome to the Eckintosh admin panel. Here's your store overview.
            </p>
          </div>
          <Button variant="outline">Date Range</Button>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <div className="flex items-center gap-1 text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-xs font-medium">+20.1%</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₵45,231.89</div>
              <p className="text-xs text-muted-foreground">vs ₵37,721.00 last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <div className="flex items-center gap-1 text-blue-600">
                <ArrowUpRight className="h-4 w-4" />
                <span className="text-xs font-medium">+15%</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,234</div>
              <p className="text-xs text-muted-foreground">1,073 orders last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8,234</div>
              <p className="text-xs text-muted-foreground">+324 new this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Order Value</CardTitle>
              <div className="flex items-center gap-1 text-orange-600">
                <ArrowUpRight className="h-4 w-4" />
                <span className="text-xs font-medium">+5%</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₵367.95</div>
              <p className="text-xs text-muted-foreground">₵350.43 last month</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: 'hsl(var(--primary))' }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Orders by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                  <Bar dataKey="value" fill="hsl(var(--accent))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { id: '#1001', customer: 'Ama Osei', amount: '₵1,234.50', status: 'Delivered' },
                  { id: '#1000', customer: 'Kwame Mensah', amount: '₵856.00', status: 'Processing' },
                  { id: '#999', customer: 'Aba Yeboah', amount: '₵2,145.00', status: 'Shipped' },
                  { id: '#998', customer: 'Yaw Asante', amount: '₵543.20', status: 'Pending' },
                ].map((order) => (
                  <div key={order.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0">
                    <div>
                      <p className="font-medium text-foreground">{order.customer}</p>
                      <p className="text-xs text-muted-foreground">{order.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">{order.amount}</p>
                      <p className={`text-xs ${
                        order.status === 'Delivered' ? 'text-green-600' :
                        order.status === 'Processing' ? 'text-blue-600' :
                        order.status === 'Shipped' ? 'text-purple-600' :
                        'text-yellow-600'
                      }`}>
                        {order.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Premium Leather Handbag', sales: 156, revenue: '₵23,400' },
                  { name: 'Classic Cotton T-Shirt', sales: 312, revenue: '₵18,720' },
                  { name: 'Designer Sunglasses', sales: 89, revenue: '₵12,450' },
                  { name: 'Athletic Shoes', sales: 204, revenue: '₵22,440' },
                ].map((product, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-border pb-4 last:border-0">
                    <div>
                      <p className="font-medium text-foreground">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.sales} sales</p>
                    </div>
                    <p className="font-medium text-foreground">{product.revenue}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Store Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Key Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Conversion Rate</p>
                <p className="text-2xl font-bold text-foreground">3.24%</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg. Session Duration</p>
                <p className="text-2xl font-bold text-foreground">4m 23s</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Return Customer Rate</p>
                <p className="text-2xl font-bold text-foreground">28.5%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
