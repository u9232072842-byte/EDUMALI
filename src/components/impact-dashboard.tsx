"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Line, LineChart, Tooltip } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { chartData } from "@/lib/data"

const chartConfig = {
  inscrits: {
    label: "Enfants Inscrits",
    color: "hsl(var(--chart-1))",
  },
  presence: {
    label: "Taux de Présence (%)",
    color: "hsl(var(--chart-2))",
  },
}

export function ImpactDashboard() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Tableau d'Impact</CardTitle>
        <CardDescription>Progression des enfants aidés et de leur participation</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-8">
            <div>
                <h3 className="font-semibold mb-4 text-center">Évolution des inscriptions</h3>
                 <ChartContainer config={chartConfig} className="h-[300px] w-full">
                    <BarChart accessibilityLayer data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                        dataKey="month"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        />
                        <YAxis />
                        <Tooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="Enfants Inscrits" fill="var(--color-inscrits)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </div>
            <div>
                 <h3 className="font-semibold mb-4 text-center">Taux de présence aux activités</h3>
                 <ChartContainer config={chartConfig} className="h-[300px] w-full">
                    <LineChart accessibilityLayer data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                        dataKey="month"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        />
                         <YAxis domain={[80, 100]} />
                        <Tooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="Taux de Présence" stroke="var(--color-presence)" strokeWidth={2} dot={{ fill: "var(--color-presence)" }} activeDot={{ r: 6 }} />
                    </LineChart>
                </ChartContainer>
            </div>
        </div>
      </CardContent>
    </Card>
  )
}
