'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Users, Eye, ShoppingCart, ArrowUp, Calendar } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const trafficData = [
  { date: 'Mar 1', visitors: 2400, pageViews: 2400 },
  { date: 'Mar 2', visitors: 2210, pageViews: 2200 },
  { date: 'Mar 3', visitors: 2290, pageViews: 2229 },
  { date: 'Mar 4', visitors: 2000, pageViews: 2000 },
  { date: 'Mar 5', visitors: 2181, pageViews: 2100 },
  { date: 'Mar 6', visitors: 2500, pageViews: 2500 },
  { date: 'Mar 7', visitors: 2100, pageViews: 2100 },
];

const trafficSourceData = [
  { name: 'Direct', value: 34.4, color: '#6366F1' },
  { name: 'Organic', value: 27.5, color: '#EC4899' },
  { name: 'Social', value: 23.0, color: '#F59E0B' },
  { name: 'Referral', value: 15.1, color: '#8B5CF6' },
];

const deviceData = [
  { name: 'Mobile', value: 45 },
  { name: 'Desktop', value: 35 },
  { name: 'Tablet', value: 20 },
];

export default function AdminAnalytics() {
  const [dateRange] = useState('7days');

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Analytics</h1>
            <p className="mt-2 text-muted-foreground">
              Track your store's performance and metrics
            </p>
          </div>
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            Last 7 Days
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
              <div className="flex items-center gap-1 text-blue-600">
                <ArrowUp className="h-4 w-4" />
                <span className="text-xs font-medium">+12%</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12,543</div>
              <p className="text-xs text-muted-foreground">vs 11,189 last week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Page Views</CardTitle>
              <div className="flex items-center gap-1 text-purple-600">
                <ArrowUp className="h-4 w-4" />
                <span className="text-xs font-medium">+8%</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45,821</div>
              <p className="text-xs text-muted-foreground">vs 42,453 last week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversions</CardTitle>
              <div className="flex items-center gap-1 text-green-600">
                <ArrowUp className="h-4 w-4" />
                <span className="text-xs font-medium">+5%</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,234</div>
              <p className="text-xs text-muted-foreground">vs 1,176 last week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Session</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4m 23s</div>
              <p className="text-xs text-muted-foreground">+18s from last week</p>
            </CardContent>
          </Card>
        </div>

        {/* Traffic and Conversions Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Traffic & Conversions Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPageViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Legend />
                <Area type="monotone" dataKey="visitors" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorVisitors)" />
                <Area type="monotone" dataKey="pageViews" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorPageViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Traffic Sources */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Traffic Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={trafficSourceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {trafficSourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Device Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={deviceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                  <Bar dataKey="value" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Popular Products */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Premium Leather Handbag', sales: 156, revenue: 23400 },
                { name: 'Classic Cotton T-Shirt', sales: 312, revenue: 18720 },
                { name: 'Designer Sunglasses', sales: 89, revenue: 12450 },
                { name: 'Athletic Shoes', sales: 204, revenue: 22440 },
                { name: 'Silk Scarf Set', sales: 67, revenue: 9100 },
              ].map((product, i) => (
                <div key={i} className="flex items-center justify-between border-b border-border pb-4 last:border-0">
                  <div>
                    <p className="font-medium text-foreground">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.sales} sales</p>
                  </div>
                  <p className="font-medium text-foreground">₵{product.revenue.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Customer Metrics */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Customer Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">New Customers</span>
                <span className="font-medium text-foreground">342</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Repeat Customers</span>
                <span className="font-medium text-foreground">89</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Customer Retention Rate</span>
                <span className="font-medium text-foreground">28.5%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg. Customer Lifetime Value</span>
                <span className="font-medium text-foreground">₵1,256</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Order Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Orders</span>
                <span className="font-medium text-foreground">1,234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg. Order Value</span>
                <span className="font-medium text-foreground">₵367.95</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Cart Abandonment Rate</span>
                <span className="font-medium text-foreground">32.4%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Return Rate</span>
                <span className="font-medium text-foreground">8.2%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
