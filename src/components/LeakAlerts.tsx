import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle, Droplets, MapPin, Clock } from "lucide-react";

const alerts = [
  {
    id: 1,
    type: "leak",
    severity: "high",
    location: "Kitchen Sink Pipeline",
    message: "Unusual flow detected - possible leak",
    time: "2 minutes ago",
    flowRate: "0.3 L/min (abnormal)",
    status: "active",
  },
  {
    id: 2,
    type: "overflow",
    severity: "medium",
    location: "Main Tank",
    message: "Water level reached 95% - motor auto-stopped",
    time: "15 minutes ago",
    flowRate: "Normal",
    status: "resolved",
  },
  {
    id: 3,
    type: "leak",
    severity: "low",
    location: "Bathroom Pipeline",
    message: "Minor flow fluctuation detected",
    time: "1 hour ago",
    flowRate: "0.1 L/min",
    status: "monitoring",
  },
];

const LeakAlerts = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">System Alerts & Notifications</h3>
        <Button variant="outline" size="sm">
          View All History
        </Button>
      </div>

      {alerts.map((alert) => (
        <Card
          key={alert.id}
          className={`p-6 shadow-soft ${
            alert.status === "active"
              ? "border-l-4 border-l-destructive bg-destructive/5"
              : alert.status === "monitoring"
              ? "border-l-4 border-l-warning bg-warning/5"
              : "border-l-4 border-l-success bg-success/5"
          }`}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-3">
              <div
                className={`h-10 w-10 rounded-full flex items-center justify-center ${
                  alert.status === "active"
                    ? "bg-destructive/10"
                    : alert.status === "monitoring"
                    ? "bg-warning/10"
                    : "bg-success/10"
                }`}
              >
                {alert.status === "resolved" ? (
                  <CheckCircle
                    className={`h-5 w-5 ${
                      alert.status === "resolved" ? "text-success" : "text-destructive"
                    }`}
                  />
                ) : (
                  <AlertTriangle
                    className={`h-5 w-5 ${
                      alert.status === "active"
                        ? "text-destructive"
                        : "text-warning"
                    }`}
                  />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-semibold text-foreground">{alert.message}</h4>
                  <Badge
                    variant="outline"
                    className={`${
                      alert.severity === "high"
                        ? "bg-destructive/10 text-destructive border-destructive/20"
                        : alert.severity === "medium"
                        ? "bg-warning/10 text-warning border-warning/20"
                        : "bg-primary/10 text-primary border-primary/20"
                    }`}
                  >
                    {alert.severity} priority
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{alert.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Droplets className="h-4 w-4" />
                    <span>Flow Rate: {alert.flowRate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{alert.time}</span>
                  </div>
                </div>
              </div>
            </div>
            <Badge
              variant="outline"
              className={`${
                alert.status === "active"
                  ? "bg-destructive/10 text-destructive border-destructive/20"
                  : alert.status === "monitoring"
                  ? "bg-warning/10 text-warning border-warning/20"
                  : "bg-success/10 text-success border-success/20"
              }`}
            >
              {alert.status}
            </Badge>
          </div>

          {alert.status === "active" && (
            <div className="flex gap-2 mt-4">
              <Button size="sm" className="bg-destructive hover:bg-destructive/90">
                Close Valve
              </Button>
              <Button size="sm" variant="outline">
                Acknowledge
              </Button>
              <Button size="sm" variant="ghost">
                View Details
              </Button>
            </div>
          )}

          {alert.status === "monitoring" && (
            <div className="flex gap-2 mt-4">
              <Button size="sm" variant="outline">
                Investigate
              </Button>
              <Button size="sm" variant="ghost">
                Dismiss
              </Button>
            </div>
          )}
        </Card>
      ))}

      {/* Summary Card */}
      <Card className="p-6 bg-card shadow-soft">
        <h4 className="font-semibold text-foreground mb-4">Alert Summary</h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 rounded-lg bg-destructive/10">
            <p className="text-3xl font-bold text-destructive">1</p>
            <p className="text-sm text-muted-foreground mt-1">Active Alerts</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-warning/10">
            <p className="text-3xl font-bold text-warning">1</p>
            <p className="text-sm text-muted-foreground mt-1">Monitoring</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-success/10">
            <p className="text-3xl font-bold text-success">12</p>
            <p className="text-sm text-muted-foreground mt-1">Resolved Today</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default LeakAlerts;
