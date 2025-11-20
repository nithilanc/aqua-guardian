import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Power, Zap, Settings } from "lucide-react";
import { toast } from "sonner";

interface MotorControlProps {
  status: "on" | "off" | "auto";
  onStatusChange: (status: "on" | "off" | "auto") => void;
}

const MotorControl = ({ status, onStatusChange }: MotorControlProps) => {
  const handleStatusChange = (newStatus: "on" | "off" | "auto") => {
    onStatusChange(newStatus);
    toast.success(`Motor ${newStatus === "auto" ? "switched to AI control" : `turned ${newStatus}`}`, {
      description: newStatus === "auto" 
        ? "AI will manage motor based on water level" 
        : `Motor is now ${newStatus === "on" ? "running" : "stopped"} manually`,
    });
  };

  return (
    <Card className="p-6 bg-card shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Motor Control</h3>
        <Badge
          variant="outline"
          className={`${
            status === "on"
              ? "bg-success/10 text-success border-success/20"
              : status === "auto"
              ? "bg-primary/10 text-primary border-primary/20"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {status === "on" ? "Running" : status === "auto" ? "AI Control" : "Stopped"}
        </Badge>
      </div>

      {/* Motor Visual */}
      <div className="flex items-center justify-center mb-8">
        <div className="relative">
          {/* Outer Ring */}
          <div
            className={`w-40 h-40 rounded-full border-8 flex items-center justify-center transition-all duration-500 ${
              status === "on"
                ? "border-success bg-success/5 shadow-glow"
                : status === "auto"
                ? "border-primary bg-primary/5"
                : "border-muted bg-muted/5"
            }`}
          >
            {/* Inner Circle */}
            <div
              className={`w-28 h-28 rounded-full flex items-center justify-center transition-all duration-500 ${
                status === "on"
                  ? "bg-success/10"
                  : status === "auto"
                  ? "bg-primary/10"
                  : "bg-muted"
              }`}
            >
              <Power
                className={`h-14 w-14 transition-all duration-500 ${
                  status === "on"
                    ? "text-success animate-pulse"
                    : status === "auto"
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              />
            </div>
          </div>

          {/* Rotating Arc for Active Status */}
          {status === "on" && (
            <div className="absolute inset-0 animate-spin" style={{ animationDuration: "3s" }}>
              <div className="w-full h-full rounded-full border-t-4 border-success" />
            </div>
          )}
        </div>
      </div>

      {/* Status Information */}
      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
          <span className="text-sm font-medium text-foreground">Current Status</span>
          <span className="text-sm font-bold text-foreground capitalize">{status}</span>
        </div>
        
        {status === "on" && (
          <div className="flex items-center justify-between p-3 rounded-lg bg-success/10">
            <span className="text-sm font-medium text-foreground">Runtime</span>
            <span className="text-sm font-bold text-success">12 min 34 sec</span>
          </div>
        )}

        {status === "auto" && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm text-foreground">AI is monitoring and will activate when needed</span>
          </div>
        )}
      </div>

      {/* Control Buttons */}
      <div className="grid grid-cols-3 gap-3">
        <Button
          variant={status === "on" ? "default" : "outline"}
          className={`${
            status === "on" ? "bg-success hover:bg-success/90 text-white" : ""
          }`}
          onClick={() => handleStatusChange("on")}
        >
          <Power className="h-4 w-4 mr-1" />
          On
        </Button>
        
        <Button
          variant={status === "off" ? "default" : "outline"}
          className={`${
            status === "off" ? "bg-destructive hover:bg-destructive/90" : ""
          }`}
          onClick={() => handleStatusChange("off")}
        >
          <Power className="h-4 w-4 mr-1" />
          Off
        </Button>
        
        <Button
          variant={status === "auto" ? "default" : "outline"}
          className={`${
            status === "auto" ? "bg-primary hover:bg-primary/90" : ""
          }`}
          onClick={() => handleStatusChange("auto")}
        >
          <Settings className="h-4 w-4 mr-1" />
          Auto
        </Button>
      </div>

      {/* Energy Info */}
      <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Today's Energy</span>
          <span className="text-sm font-bold text-foreground">2.4 kWh</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Estimated cost</span>
          <span className="text-xs font-semibold text-accent">₹18.50</span>
        </div>
      </div>
    </Card>
  );
};

export default MotorControl;
