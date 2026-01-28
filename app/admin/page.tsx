"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Users, MessageSquare, TrendingUp, Shield, Database } from "lucide-react"
import { createBrowserClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface Stats {
  totalUsers: number
  totalSubscriptions: number
  adminUsers: number
  regularUsers: number
}

const monthlyData = [
  { name: "Ene", usuarios: 12 },
  { name: "Feb", usuarios: 19 },
  { name: "Mar", usuarios: 15 },
  { name: "Abr", usuarios: 28 },
  { name: "May", usuarios: 22 },
  { name: "Jun", usuarios: 35 },
]

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalSubscriptions: 0,
    adminUsers: 0,
    regularUsers: 0,
  })
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    const supabase = createBrowserClient()

    // Fetch users for stats
    const { data: usersData, error: usersError } = await supabase.from("users").select("*")

    if (!usersError && usersData) {
      const adminCount = usersData.filter((u) => u.role === "admin").length
      setStats({
        totalUsers: usersData.length,
        totalSubscriptions: 0, // TODO: fetch from subscriptions table
        adminUsers: adminCount,
        regularUsers: usersData.length - adminCount,
      })
    }

    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          <Shield className="w-10 h-10 text-primary" />
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Panel de Administración</h1>
            <p className="text-muted-foreground">Gestiona usuarios y monitorea la plataforma Agrilpa</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-l-4 border-l-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Total Usuarios</p>
                <p className="text-3xl font-bold text-foreground">{stats.totalUsers}</p>
                <p className="text-xs text-green-600 mt-2">{stats.regularUsers} regulares</p>
              </div>
              <Users className="w-12 h-12 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-l-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Administradores</p>
                <p className="text-3xl font-bold text-foreground">{stats.adminUsers}</p>
                <p className="text-xs text-blue-600 mt-2">Con acceso completo</p>
              </div>
              <Shield className="w-12 h-12 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-l-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Suscripciones</p>
                <p className="text-3xl font-bold text-foreground">{stats.totalSubscriptions}</p>
                <p className="text-xs text-green-600 mt-2">Newsletter</p>
              </div>
              <MessageSquare className="w-12 h-12 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-l-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Base de Datos</p>
                <p className="text-3xl font-bold text-foreground">Activa</p>
                <p className="text-xs text-green-600 mt-2">Todas las tablas</p>
              </div>
              <Database className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Chart */}
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-foreground">Registro de Usuarios</h3>
              <p className="text-sm text-muted-foreground mt-1">Nuevos usuarios por mes</p>
            </div>
            <TrendingUp className="w-6 h-6 text-primary" />
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.3} />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "2px solid var(--color-primary)",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="usuarios" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">Accesos Rápidos</h3>
              <p className="text-sm text-muted-foreground">Navega a las secciones principales</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <Link href="/admin/usuarios">
              <Button
                variant="outline"
                className="w-full h-24 flex flex-col items-center justify-center gap-2 bg-transparent"
              >
                <Users className="w-8 h-8 text-primary" />
                <span className="font-semibold">Gestión de Usuarios</span>
              </Button>
            </Link>
            <Button
              variant="outline"
              className="w-full h-24 flex flex-col items-center justify-center gap-2 bg-transparent"
              disabled
            >
              <Database className="w-8 h-8 text-muted-foreground" />
              <span className="font-semibold text-muted-foreground">Sistema</span>
            </Button>
            <Button
              variant="outline"
              className="w-full h-24 flex flex-col items-center justify-center gap-2 bg-transparent"
              disabled
            >
              <Shield className="w-8 h-8 text-muted-foreground" />
              <span className="font-semibold text-muted-foreground">Configuración</span>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
