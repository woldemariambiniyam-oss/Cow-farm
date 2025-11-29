'use client'

import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, ShoppingCart, DollarSign, Package, AlertCircle } from 'lucide-react'

const salesData = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 5000 },
  { name: 'Apr', sales: 4500 },
  { name: 'May', sales: 6000 },
  { name: 'Jun', sales: 5500 },
]

const categoryData = [
  { name: 'Dairy Cows', value: 45, color: '#8884d8' },
  { name: 'Beef Cows', value: 32, color: '#82ca9d' },
  { name: 'Pregnant Cows', value: 28, color: '#ffc658' },
  { name: 'Oxen', value: 15, color: '#ff7c7c' },
]

const quickActions = [
  { title: 'Add New Cow', icon: Package, color: 'bg-blue-500' },
  { title: 'Add Category', icon: TrendingUp, color: 'bg-green-500' },
  { title: 'View Orders', icon: ShoppingCart, color: 'bg-yellow-500' },
  { title: 'Manage Users', icon: Users, color: 'bg-purple-500' },
]

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState({
    totalCows: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingPayments: 0,
    registeredSellers: 0,
    registeredCustomers: 0,
    totalCategories: 0,
  })

  useEffect(() => {
    // Fetch metrics from API
    // For now, using mock data
    setMetrics({
      totalCows: 187,
      totalOrders: 1247,
      totalRevenue: 245680,
      pendingPayments: 23,
      registeredSellers: 45,
      registeredCustomers: 1234,
      totalCategories: 8,
    })
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="text-sm text-gray-500">Last updated: {new Date().toLocaleString()}</div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <Package className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Cows</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.totalCows}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <ShoppingCart className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.totalOrders}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-yellow-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${metrics.totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Payments</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.pendingPayments}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Sales Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Category Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <button
              key={index}
              className={`${action.color} text-white p-4 rounded-lg hover:opacity-80 transition-opacity flex flex-col items-center`}
            >
              <action.icon className="h-8 w-8 mb-2" />
              <span className="text-sm font-medium">{action.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2 border-b">
            <div>
              <p className="font-medium">New cow added: Holstein Dairy Cow</p>
              <p className="text-sm text-gray-500">2 hours ago</p>
            </div>
            <span className="text-green-600 font-medium">Success</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b">
            <div>
              <p className="font-medium">Order #1234 completed</p>
              <p className="text-sm text-gray-500">4 hours ago</p>
            </div>
            <span className="text-blue-600 font-medium">Completed</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="font-medium">New seller registered: Farmer John</p>
              <p className="text-sm text-gray-500">6 hours ago</p>
            </div>
            <span className="text-yellow-600 font-medium">Pending Approval</span>
          </div>
        </div>
      </div>
    </div>
  )
}
