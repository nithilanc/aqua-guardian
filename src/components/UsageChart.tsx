import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const dailyData = [
  { name: "Mon", usage: 240 },
  { name: "Tue", usage: 235 },
  { name: "Wed", usage: 255 },
  { name: "Thu", usage: 228 },
  { name: "Fri", usage: 245 },
  { name: "Sat", usage: 268 },
  { name: "Sun", usage: 242 },
];

const weeklyData = [
  { name: "Week 1", usage: 1680 },
  { name: "Week 2", usage: 1725 },
  { name: "Week 3", usage: 1645 },
  { name: "Week 4", usage: 1698 },
];

const monthlyData = [
  { name: "Jan", usage: 6850 },
  { name: "Feb", usage: 6420 },
  { name: "Mar", usage: 7125 },
  { name: "Apr", usage: 6980 },
  { name: "May", usage: 7245 },
  { name: "Jun", usage: 7040 },
];

const UsageChart = () => {
  return (
    <Card className="p-6 bg-card shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-6">Water Usage Analytics</h3>
      
      <Tabs defaultValue="daily" className="space-y-4">
        <TabsList className="bg-muted">
          <TabsTrigger value="daily">Daily</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="space-y-4">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                  label={{ value: 'Liters', angle: -90, position: 'insideLeft', style: { fill: 'hsl(var(--muted-foreground))' } }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Bar dataKey="usage" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Average</p>
              <p className="text-2xl font-bold text-foreground">245 L</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Peak</p>
              <p className="text-2xl font-bold text-warning">268 L</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Low</p>
              <p className="text-2xl font-bold text-success">228 L</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="weekly" className="space-y-4">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                  label={{ value: 'Liters', angle: -90, position: 'insideLeft', style: { fill: 'hsl(var(--muted-foreground))' } }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="usage" 
                  stroke="hsl(var(--secondary))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--secondary))', r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Weekly Avg</p>
              <p className="text-2xl font-bold text-foreground">1,687 L</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">This Week</p>
              <p className="text-2xl font-bold text-primary">1,698 L</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Trend</p>
              <p className="text-2xl font-bold text-accent">+0.7%</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="monthly" className="space-y-4">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                  label={{ value: 'Liters', angle: -90, position: 'insideLeft', style: { fill: 'hsl(var(--muted-foreground))' } }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Bar dataKey="usage" fill="hsl(var(--accent))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Monthly Avg</p>
              <p className="text-2xl font-bold text-foreground">6,943 L</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="text-2xl font-bold text-primary">7,245 L</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">vs Last</p>
              <p className="text-2xl font-bold text-warning">+2.9%</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
};

export default UsageChart;
