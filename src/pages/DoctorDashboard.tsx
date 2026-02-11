import { useState } from "react";
import { LayoutDashboard, Calendar, MessageCircle, Clock, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { appointments } from "@/data/mockData";

const navItems = [
  { to: "/doctor-dashboard", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { to: "/book-appointment", label: "Appointments", icon: <Calendar className="h-4 w-4" /> },
  { to: "/chat", label: "Chat", icon: <MessageCircle className="h-4 w-4" /> },
];

const DoctorDashboard = () => {
  const [requests, setRequests] = useState(
    appointments.filter((a) => a.status === "pending" || a.status === "confirmed")
  );

  const handleAction = (id: string, action: "accept" | "reject") => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: action === "accept" ? "confirmed" : "cancelled" } : r
      )
    );
  };

  return (
    <DashboardLayout navItems={navItems} title="Doctor Dashboard" userName="Dr. Sarah Johnson">
      {/* Profile summary */}
      <div className="bg-gradient-hero rounded-xl p-6 mb-6 text-primary-foreground">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-xl bg-primary-foreground/20 flex items-center justify-center text-2xl font-bold">
            SJ
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">Dr. Sarah Johnson</h2>
            <p className="text-sm text-primary-foreground/80">Cardiologist · 12 years experience</p>
            <p className="text-sm text-primary-foreground/80">Rating: ⭐ 4.9</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Set availability */}
        <div className="bg-card rounded-xl border border-border p-5 shadow-card">
          <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            Set Availability
          </h3>
          <div className="space-y-3">
            <div className="space-y-2">
              <Label>Date</Label>
              <Input type="date" />
            </div>
            <div className="space-y-2">
              <Label>Start Time</Label>
              <Input type="time" />
            </div>
            <div className="space-y-2">
              <Label>End Time</Label>
              <Input type="time" />
            </div>
            <Button className="w-full bg-gradient-hero text-primary-foreground hover:opacity-90">
              Save Availability
            </Button>
          </div>
        </div>

        {/* Appointment requests */}
        <div className="bg-card rounded-xl border border-border p-5 shadow-card">
          <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            Appointment Requests
          </h3>
          <div className="space-y-3">
            {requests.map((r) => (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                <div>
                  <p className="font-medium text-sm text-foreground">Patient Appointment</p>
                  <p className="text-xs text-muted-foreground">
                    {r.date} · {r.time}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {r.status === "pending" ? (
                    <>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-success hover:bg-success/10" onClick={() => handleAction(r.id, "accept")}>
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => handleAction(r.id, "reject")}>
                        <X className="h-4 w-4" />
                      </Button>
                    </>
                  ) : (
                    <Badge className={`text-xs capitalize ${r.status === "confirmed" ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground"}`}>
                      {r.status}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DoctorDashboard;
