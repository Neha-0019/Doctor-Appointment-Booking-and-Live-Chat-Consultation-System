import { useState } from "react";
import { LayoutDashboard, Calendar, MessageCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import DashboardLayout from "@/components/layout/DashboardLayout";
import DoctorCard from "@/components/doctors/DoctorCard";
import { doctors, appointments, specializations } from "@/data/mockData";

const statusColors: Record<string, string> = {
  confirmed: "bg-success text-success-foreground",
  pending: "bg-warning text-warning-foreground",
  completed: "bg-muted text-muted-foreground",
  cancelled: "bg-destructive text-destructive-foreground",
};

const navItems = [
  { to: "/patient-dashboard", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { to: "/book-appointment", label: "Appointments", icon: <Calendar className="h-4 w-4" /> },
  { to: "/chat", label: "Chat", icon: <MessageCircle className="h-4 w-4" /> },
];

const PatientDashboard = () => {
  const [search, setSearch] = useState("");
  const [spec, setSpec] = useState("All Specializations");

  const filtered = doctors.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchSpec = spec === "All Specializations" || d.specialization === spec;
    return matchSearch && matchSpec;
  });

  return (
    <DashboardLayout navItems={navItems} title="Patient Dashboard" userName="John Smith">
      {/* Welcome */}
      <div className="bg-gradient-hero rounded-xl p-6 mb-6 text-primary-foreground">
        <h2 className="font-display text-xl font-bold">Welcome back, John! 👋</h2>
        <p className="text-sm text-primary-foreground/80 mt-1">Find and book appointments with the best doctors.</p>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search doctors..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={spec} onValueChange={setSpec}>
          <SelectTrigger className="w-full sm:w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {specializations.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Doctor cards */}
      <h3 className="font-display font-semibold text-foreground mb-4">Available Doctors</h3>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        {filtered.map((d) => (
          <DoctorCard key={d.id} doctor={d} />
        ))}
      </div>

      {/* Appointment history */}
      <h3 className="font-display font-semibold text-foreground mb-4">Appointment History</h3>
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Doctor</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">Specialization</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Date</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">Time</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-medium text-foreground">{a.doctorName}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{a.specialization}</td>
                  <td className="px-4 py-3 text-muted-foreground">{a.date}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{a.time}</td>
                  <td className="px-4 py-3">
                    <Badge className={`${statusColors[a.status]} capitalize text-xs`}>{a.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PatientDashboard;
