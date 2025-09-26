'use client'
import { useState } from 'react'
import { Users, TrendingUp, Package, MessageSquare } from 'lucide-react'
import Link from 'next/link' // Jangan lupa import Link

export default function Dashboard() {
  const [stats] = useState({
    totalCustomers: 124,
    newLeads: 15,
    pendingOrders: 8,
    satisfactionRate: 94
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800">CRM Indojasa</h2>
        </div>
        <nav className="mt-8">
          {/* Gunakan Link instead of <a> tag */}
          <Link href="/dashboard" className="block py-3 px-6 bg-blue-50 text-blue-600 border-r-4 border-blue-600">Dashboard</Link>
          <Link href="/customers" className="block py-3 px-6 text-gray-600 hover:bg-gray-50">Pelanggan</Link>
          <a href="#" className="block py-3 px-6 text-gray-600 hover:bg-gray-50">Proyek</a>
          <a href="#" className="block py-3 px-6 text-gray-600 hover:bg-gray-50">Laporan</a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            icon={<Users className="h-8 w-8" />}
            title="Total Pelanggan"
            value={stats.totalCustomers}
            color="blue"
          />
          <StatCard 
            icon={<TrendingUp className="h-8 w-8" />}
            title="Leads Baru"
            value={stats.newLeads}
            color="green"
          />
          <StatCard 
            icon={<Package className="h-8 w-8" />}
            title="Pesanan Pending"
            value={stats.pendingOrders}
            color="orange"
          />
          <StatCard 
            icon={<MessageSquare className="h-8 w-8" />}
            title="Kepuasan Pelanggan"
            value={`${stats.satisfactionRate}%`}
            color="purple"
          />
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Aktivitas Terkini</h2>
          <div className="space-y-3">
            <ActivityItem 
              time="10:30"
              action="Pelanggan baru mendaftar"
              customer="PT Jaya Abadi"
            />
            <ActivityItem 
              time="09:15"
              action="Pesanan dikonfirmasi"
              customer="CV Mandiri Sejahtera"
            />
            <ActivityItem 
              time="08:45"
              action="Follow-up meeting"
              customer="Budi Santoso"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, title, value, color }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    orange: 'bg-orange-50 text-orange-600',
    purple: 'bg-purple-50 text-purple-600'
  }

  return (
    <div className={`p-6 rounded-lg ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        {icon}
      </div>
    </div>
  )
}

function ActivityItem({ time, action, customer }) {
  return (
    <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded">
      <span className="text-sm text-gray-500">{time}</span>
      <div className="flex-1">
        <p className="font-medium">{action}</p>
        <p className="text-sm text-gray-600">{customer}</p>
      </div>
    </div>
  )
}