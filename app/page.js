'use client'
import Link from 'next/link'
import { Building, Users, BarChart3, Phone } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Building className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">CRM Indojasa</span>
            </div>
            <nav className="flex space-x-6">
              <Link href="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
              <Link href="/customers" className="text-gray-700 hover:text-blue-600">Pelanggan</Link>
              <Link href="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg">Login</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold text-white mb-6">
          Sistem CRM PT Indojasa
        </h1>
        <p className="text-xl text-blue-100 mb-8">
          Kelola hubungan pelanggan dengan lebih efisien dan profesional
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <FeatureCard 
            icon={<Users className="h-12 w-12 text-blue-600" />}
            title="Manajemen Pelanggan"
            description="Kelola data pelanggan secara terpusat dan terorganisir"
          />
          <FeatureCard 
            icon={<BarChart3 className="h-12 w-12 text-blue-600" />}
            title="Analytics"
            description="Pantau performa bisnis dengan dashboard interaktif"
          />
          <FeatureCard 
            icon={<Phone className="h-12 w-12 text-blue-600" />}
            title="Dukungan 24/7"
            description="Tim support siap membantu kapan saja"
          />
        </div>

        <Link 
          href="/dashboard"
          className="inline-block mt-12 bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50"
        >
          Mulai Sekarang
        </Link>
      </main>
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}