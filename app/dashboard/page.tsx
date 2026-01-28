"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from "recharts"
import { TrendingUp, Users, FileText, MessageSquare, Activity } from 'lucide-react'

const salesData = [
  { name: "Ene", ventas: 4000 },
  { name: "Feb", ventas: 3000 },
  { name: "Mar", ventas: 2000 },
  { name: "Abr", ventas: 2780 },
  { name: "May", ventas: 1890 },
  { name: "Jun", ventas: 2390 },
]

const activityData = [
  { name: "Sem 1", transacciones: 24 },
  { name: "Sem 2", transacciones: 13 },
  { name: "Sem 3", transacciones: 98 },
  { name: "Sem 4", transacciones: 39 },
]

export default function DashboardPage() {
  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Bienvenido de vuelta</h1>
          <p className="text-muted-foreground">Aquí está el resumen de tu actividad en Agrilpa</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-l-4 border-l-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Ventas Totales</p>
                <p className="text-3xl font-bold text-foreground">$12,500</p>
                <p className="text-xs text-green-600 mt-2">+12% este mes</p>
              </div>
              <TrendingUp className="w-12 h-12 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-l-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Clientes Activos</p>
                <p className="text-3xl font-bold text-foreground">24</p>
                <p className="text-xs text-green-600 mt-2">+3 nuevos</p>
              </div>
              <Users className="w-12 h-12 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-l-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Productos Activos</p>
                <p className="text-3xl font-bold text-foreground">8</p>
                <p className="text-xs text-green-600 mt-2">Todos verificados</p>
              </div>
              <FileText className="w-12 h-12 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-l-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Mensajes</p>
                <p className="text-3xl font-bold text-foreground">5</p>
                <p className="text-xs text-orange-600 mt-2">3 sin leer</p>
              </div>
              <MessageSquare className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 bg-gradient-to-br from-card to-card/50 shadow-lg border-2">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-foreground">Ventas por Mes</h3>
                <p className="text-sm text-muted-foreground mt-1">Rendimiento mensual del año</p>
              </div>
              <div className="bg-primary/10 p-3 rounded-full">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
            </div>
            
            <div className="mb-4 p-4 bg-primary/5 rounded-lg border border-primary/10">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Acumulado</p>
                  <p className="text-3xl font-bold text-primary mt-1">$16,060</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Promedio</p>
                  <p className="text-xl font-semibold text-foreground mt-1">$2,677</p>
                </div>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <defs>
                  <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.9}/>
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.3} />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--color-muted-foreground)" 
                  fontSize={12}
                  fontWeight={500}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  tickFormatter={(value) => `$${value/1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "2px solid var(--color-primary)",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                  labelStyle={{ fontWeight: "bold", color: "var(--color-foreground)" }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, "Ventas"]}
                />
                <Bar 
                  dataKey="ventas" 
                  fill="url(#colorVentas)" 
                  radius={[12, 12, 0, 0]}
                  maxBarSize={60}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-card to-card/50 shadow-lg border-2">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-foreground">Transacciones por Semana</h3>
                <p className="text-sm text-muted-foreground mt-1">Actividad semanal reciente</p>
              </div>
              <div className="bg-primary/10 p-3 rounded-full">
                <Activity className="w-6 h-6 text-primary" />
              </div>
            </div>
            
            <div className="mb-4 p-4 bg-primary/5 rounded-lg border border-primary/10">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total de Transacciones</p>
                  <p className="text-3xl font-bold text-primary mt-1">174</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Promedio Semanal</p>
                  <p className="text-xl font-semibold text-foreground mt-1">43.5</p>
                </div>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="colorTransacciones" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.3} />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--color-muted-foreground)" 
                  fontSize={12}
                  fontWeight={500}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "2px solid var(--color-primary)",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                  labelStyle={{ fontWeight: "bold", color: "var(--color-foreground)" }}
                  formatter={(value: number) => [value, "Transacciones"]}
                />
                <Area
                  type="monotone"
                  dataKey="transacciones"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  fill="url(#colorTransacciones)"
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 5 }}
                  activeDot={{ r: 7, strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="p-6 mt-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Actividad Reciente</h3>
          <div className="space-y-4">
            {[
              { action: "Nueva cotización recibida", time: "Hace 2 horas", type: "info" },
              { action: "Producto vendido: Tomates frescos", time: "Hace 5 horas", type: "success" },
              { action: "Nuevo mensaje de Juan López", time: "Hace 1 día", type: "info" },
              { action: "Tu perfil fue verificado", time: "Hace 3 días", type: "success" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between pb-4 border-b border-border last:border-b-0"
              >
                <div>
                  <p className="font-medium text-foreground">{item.action}</p>
                  <p className="text-sm text-muted-foreground">{item.time}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.type === "success" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {item.type === "success" ? "Completado" : "Nuevo"}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
