import { LayoutDashboard, Users, Calendar, Shield, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { adminStats, pendingDoctors, allUsers } from "@/data/mockData";

const navItems = [
  { to: "/admin-dashboard", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { to: "/admin-dashboard", label: "Users", icon: <Users className="h-4 w-4" /> },
  { to: "/admin-dashboard", label: "Approvals", icon: <Shield className="h-4 w-4" /> },
];

const stats = [
  { label: "Total Doctors", value: adminStats.totalDoctors, icon: Users, color: "bg-primary" },
  { label: "Total Patients", value: adminStats.totalPatients, icon: Users, color: "bg-success" },
  { label: "Appointments", value: adminStats.totalAppointments, icon: Calendar, color: "bg-info" },
  { label: "Pending Approvals", value: adminStats.pendingApprovals, icon: Shield, color: "bg-warning" },
];

const AdminDashboard = () => {
  return (
    <DashboardLayout navItems={navItems} title="Admin Dashboard" userName="Admin User">
      {/* Stats */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-card rounded-xl border border-border p-5 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-display font-bold text-foreground mt-1">{s.value}</p>
              </div>
              <div className={`h-11 w-11 rounded-lg ${s.color} flex items-center justify-center`}>
                <s.icon className="h-5 w-5 text-primary-foreground" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pending doctor approvals */}
        <div className="bg-card rounded-xl border border-border p-5 shadow-card">
          <h3 className="font-display font-semibold text-foreground mb-4">Doctor Approval Requests</h3>
          <div className="space-y-3">
            {pendingDoctors.map((d) => (
              <div key={d.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                <div>
                  <p className="font-medium text-sm text-foreground">{d.name}</p>
                  <p className="text-xs text-muted-foreground">{d.specialization} · {d.experience} yrs</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-success hover:bg-success/10">
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:bg-destructive/10">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Users table */}
        <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="font-display font-semibold text-foreground">Manage Users</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Name</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">Email</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Role</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {allUsers.map((u) => (
                  <tr key={u.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 font-medium text-foreground">{u.name}</td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{u.email}</td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary" className="text-xs">{u.role}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge className="bg-success text-success-foreground text-xs">{u.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
