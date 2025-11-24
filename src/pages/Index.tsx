import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Droplets, Gauge, AlertTriangle, TrendingUp, Power, Bell, Activity, Calendar, Waves, Sparkles } from "lucide-react";
import WaterTankGauge from "@/components/WaterTankGauge";
import UsageChart from "@/components/UsageChart";
import LeakAlerts from "@/components/LeakAlerts";
import AIInsights from "@/components/AIInsights";
import MotorControl from "@/components/MotorControl";
import Header from "@/components/Header";

const Index = () => {
  const [waterLevel, setWaterLevel] = useState(75);
  const [flowRate, setFlowRate] = useState(8.5);
  const [motorStatus, setMotorStatus] = useState<"on" | "off" | "auto">("auto");
  const [dailyUsage, setDailyUsage] = useState(245);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setWaterLevel((prev) => Math.max(20, Math.min(100, prev + (Math.random() - 0.5) * 3)));
      setFlowRate((prev) => Math.max(0, prev + (Math.random() - 0.5) * 1.5));
      setDailyUsage((prev) => prev + Math.random() * 0.5);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Status Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card className="p-6 bg-card shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Tank Level</p>
                <h3 className="text-3xl font-bold text-foreground mt-1">{waterLevel.toFixed(0)}%</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {waterLevel > 80 ? "Optimal" : waterLevel > 40 ? "Moderate" : "Low"}
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Gauge className="h-6 w-6 text-primary" />
              </div>
            </div>
            <Progress value={waterLevel} className="mt-4" />
          </Card>

          <Card className="p-6 bg-card shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Flow Rate</p>
                <h3 className="text-3xl font-bold text-foreground mt-1">{flowRate.toFixed(1)}</h3>
                <p className="text-xs text-muted-foreground mt-1">Liters/min</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <Activity className="h-6 w-6 text-secondary" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                Normal
              </Badge>
            </div>
          </Card>

          <Card className="p-6 bg-card shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Today's Usage</p>
                <h3 className="text-3xl font-bold text-foreground mt-1">{dailyUsage.toFixed(0)}</h3>
                <p className="text-xs text-muted-foreground mt-1">Liters</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                -12% vs yesterday
              </Badge>
            </div>
          </Card>

          <Card className="p-6 bg-card shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Motor Status</p>
                <h3 className="text-2xl font-bold text-foreground mt-1 capitalize">{motorStatus}</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {motorStatus === "on" ? "Running" : motorStatus === "off" ? "Stopped" : "AI Controlled"}
                </p>
              </div>
              <div className={`h-12 w-12 rounded-full flex items-center justify-center ${
                motorStatus === "on" ? "bg-success/10" : "bg-muted"
              }`}>
                <Power className={`h-6 w-6 ${motorStatus === "on" ? "text-success" : "text-muted-foreground"}`} />
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4" size="sm">
              View Controls
            </Button>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 shadow-soft border-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <Waves className="h-5 w-5 text-primary" />
              <p className="text-sm font-semibold text-foreground">Fun Activities</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Water Balloon Toss</p>
                  <p className="text-xs text-muted-foreground">Challenge your friends!</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">DIY Water Fountain</p>
                  <p className="text-xs text-muted-foreground">Build & create together</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="bg-muted">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <WaterTankGauge level={waterLevel} />
              <MotorControl status={motorStatus} onStatusChange={setMotorStatus} />
            </div>
            <UsageChart />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <UsageChart />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-6 bg-card shadow-soft">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold text-foreground">Weekly Average</h3>
                </div>
                <p className="text-3xl font-bold text-foreground">1,680 L</p>
                <p className="text-sm text-muted-foreground mt-2">240 L per day</p>
              </Card>
              <Card className="p-6 bg-card shadow-soft">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="h-5 w-5 text-secondary" />
                  <h3 className="font-semibold text-foreground">Monthly Total</h3>
                </div>
                <p className="text-3xl font-bold text-foreground">7,245 L</p>
                <p className="text-sm text-muted-foreground mt-2">+3% vs last month</p>
              </Card>
              <Card className="p-6 bg-card shadow-soft">
                <div className="flex items-center gap-3 mb-4">
                  <Droplets className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold text-foreground">Lifetime Usage</h3>
                </div>
                <p className="text-3xl font-bold text-foreground">98,430 L</p>
                <p className="text-sm text-muted-foreground mt-2">Since Jan 2024</p>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <LeakAlerts />
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <AIInsights />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;
