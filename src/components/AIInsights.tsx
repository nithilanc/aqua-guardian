import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, TrendingUp, Lightbulb, Calendar, Droplets, Zap } from "lucide-react";

const insights = [
  {
    id: 1,
    type: "prediction",
    icon: Brain,
    title: "Tomorrow's Water Demand Forecast",
    description: "Based on historical patterns, tomorrow's usage is expected to be 12% higher than average. Early morning refill scheduled at 5:30 AM.",
    confidence: "94%",
    color: "primary",
  },
  {
    id: 2,
    type: "optimization",
    icon: TrendingUp,
    title: "Usage Pattern Detected",
    description: "Your household uses 35% more water on weekends. Consider activating Economy Mode during weekdays to save up to 45 liters per day.",
    confidence: "89%",
    color: "secondary",
  },
  {
    id: 3,
    type: "recommendation",
    icon: Lightbulb,
    title: "Conservation Opportunity",
    description: "Peak usage occurs between 7-9 AM. Shifting laundry to off-peak hours could reduce motor runtime by 18 minutes daily, saving ₹127/month.",
    confidence: "91%",
    color: "accent",
  },
  {
    id: 4,
    type: "weather",
    icon: Calendar,
    title: "Weather-Based Adjustment",
    description: "Rain expected next week. AI will reduce automatic refills by 15% to prevent overflow. Estimated savings: 280 liters.",
    confidence: "86%",
    color: "success",
  },
];

const monthlyReport = {
  totalUsage: 7245,
  avgDaily: 241,
  efficiency: 87,
  savings: 420,
  trend: "+3%",
  costSavings: "₹315",
};

const AIInsights = () => {
  return (
    <div className="space-y-6">
      {/* Monthly Report Card */}
      <Card className="p-6 bg-water-gradient shadow-glow border-primary/20">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Droplets className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Monthly Water Report</h3>
              <p className="text-sm text-white/80">May 2024 Summary</p>
            </div>
          </div>
          <Badge variant="outline" className="bg-white/20 text-white border-white/30">
            AI Generated
          </Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <p className="text-sm text-white/80 mb-1">Total Usage</p>
            <p className="text-2xl font-bold text-white">{monthlyReport.totalUsage} L</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <p className="text-sm text-white/80 mb-1">Daily Average</p>
            <p className="text-2xl font-bold text-white">{monthlyReport.avgDaily} L</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <p className="text-sm text-white/80 mb-1">Efficiency Score</p>
            <p className="text-2xl font-bold text-white">{monthlyReport.efficiency}%</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <p className="text-sm text-white/80 mb-1">Water Saved</p>
            <p className="text-2xl font-bold text-white">{monthlyReport.savings} L</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <p className="text-sm text-white/80 mb-1">vs Last Month</p>
            <p className="text-2xl font-bold text-white">{monthlyReport.trend}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <p className="text-sm text-white/80 mb-1">Cost Savings</p>
            <p className="text-2xl font-bold text-white">{monthlyReport.costSavings}</p>
          </div>
        </div>
      </Card>

      {/* AI Insights Cards */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">AI-Powered Insights</h3>
        
        {insights.map((insight) => {
          const Icon = insight.icon;
          return (
            <Card key={insight.id} className="p-6 bg-card shadow-soft">
              <div className="flex items-start gap-4">
                <div
                  className={`h-12 w-12 rounded-xl flex items-center justify-center ${
                    insight.color === "primary"
                      ? "bg-primary/10"
                      : insight.color === "secondary"
                      ? "bg-secondary/10"
                      : insight.color === "accent"
                      ? "bg-accent/10"
                      : "bg-success/10"
                  }`}
                >
                  <Icon
                    className={`h-6 w-6 ${
                      insight.color === "primary"
                        ? "text-primary"
                        : insight.color === "secondary"
                        ? "text-secondary"
                        : insight.color === "accent"
                        ? "text-accent"
                        : "text-success"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{insight.title}</h4>
                    <Badge variant="outline" className="bg-muted text-muted-foreground">
                      {insight.confidence} confidence
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Conservation Tips */}
      <Card className="p-6 bg-eco-gradient shadow-soft border-accent/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <h3 className="text-lg font-bold text-white">Conservation Tips</h3>
        </div>
        <ul className="space-y-3">
          <li className="flex items-start gap-3 text-white">
            <span className="text-white/60">•</span>
            <span className="text-sm">Fix minor leaks immediately - even 0.1 L/min adds up to 144L monthly</span>
          </li>
          <li className="flex items-start gap-3 text-white">
            <span className="text-white/60">•</span>
            <span className="text-sm">Enable Economy Mode during low-usage periods to reduce wastage</span>
          </li>
          <li className="flex items-start gap-3 text-white">
            <span className="text-white/60">•</span>
            <span className="text-sm">Your current efficiency is excellent - keep it up to save ₹3,800 annually</span>
          </li>
        </ul>
      </Card>
    </div>
  );
};

export default AIInsights;
