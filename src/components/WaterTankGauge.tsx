import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface WaterTankGaugeProps {
  level: number;
}

const WaterTankGauge = ({ level }: WaterTankGaugeProps) => {
  const getStatusColor = () => {
    if (level > 80) return "bg-success";
    if (level > 40) return "bg-warning";
    return "bg-destructive";
  };

  const getStatusText = () => {
    if (level > 80) return { text: "Optimal", variant: "success" as const };
    if (level > 40) return { text: "Moderate", variant: "warning" as const };
    return { text: "Low - Refilling", variant: "destructive" as const };
  };

  const status = getStatusText();

  return (
    <Card className="p-6 bg-card shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Water Tank Monitor</h3>
        <Badge
          variant="outline"
          className={`${
            status.variant === "success"
              ? "bg-success/10 text-success border-success/20"
              : status.variant === "warning"
              ? "bg-warning/10 text-warning border-warning/20"
              : "bg-destructive/10 text-destructive border-destructive/20"
          }`}
        >
          {status.text}
        </Badge>
      </div>

      <div className="relative flex items-center justify-center">
        {/* Tank Container */}
        <div className="relative w-48 h-64 border-4 border-border rounded-b-3xl rounded-t-lg overflow-hidden bg-muted/30">
          {/* Water Level */}
          <div
            className={`absolute bottom-0 left-0 right-0 transition-all duration-1000 ease-out ${getStatusColor()}/20 border-t-4 ${getStatusColor()}`}
            style={{ height: `${level}%` }}
          >
            {/* Animated Water Surface */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-pulse" />
            
            {/* Water Ripples */}
            <div className="absolute inset-0 opacity-30">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="absolute inset-x-0 top-0 h-px bg-white/40"
                  style={{
                    top: `${i * 33}%`,
                    animation: `ripple 3s ease-in-out infinite ${i * 0.5}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Level Percentage Display */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="bg-card/90 backdrop-blur-sm px-6 py-3 rounded-xl border border-border shadow-soft">
              <p className="text-4xl font-bold text-foreground">{level.toFixed(0)}%</p>
            </div>
          </div>

          {/* Level Markers */}
          <div className="absolute inset-y-0 right-0 flex flex-col justify-between py-4 pr-2">
            {[100, 75, 50, 25, 0].map((mark) => (
              <div key={mark} className="flex items-center gap-2">
                <div className="w-6 h-px bg-border" />
                <span className="text-xs text-muted-foreground">{mark}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Capacity</p>
          <p className="text-xl font-bold text-foreground">1000 L</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Current</p>
          <p className="text-xl font-bold text-foreground">{(level * 10).toFixed(0)} L</p>
        </div>
      </div>

      <style>{`
        @keyframes ripple {
          0%, 100% { transform: translateY(0); opacity: 0.3; }
          50% { transform: translateY(-4px); opacity: 0.6; }
        }
      `}</style>
    </Card>
  );
};

export default WaterTankGauge;
