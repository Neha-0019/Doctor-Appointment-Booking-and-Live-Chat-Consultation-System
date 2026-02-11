import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Check, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { doctors, timeSlots } from "@/data/mockData";
import Navbar from "@/components/layout/Navbar";

const BookAppointment = () => {
  const [searchParams] = useSearchParams();
  const doctorId = searchParams.get("doctor");
  const doctor = doctors.find((d) => d.id === doctorId) || doctors[0];

  const [date, setDate] = useState<Date>();
  const [selectedSlot, setSelectedSlot] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  if (confirmed) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 flex items-center justify-center">
          <div className="bg-card rounded-xl border border-border p-8 shadow-card text-center max-w-md w-full animate-fade-in">
            <div className="h-16 w-16 rounded-full bg-success flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-success-foreground" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">Appointment Confirmed!</h2>
            <p className="text-muted-foreground mt-2 text-sm">
              Your appointment with <span className="font-semibold text-foreground">{doctor.name}</span> has been booked.
            </p>
            <div className="mt-4 p-3 rounded-lg bg-muted text-sm">
              <p className="text-foreground font-medium">{date && format(date, "PPP")}</p>
              <p className="text-muted-foreground">{selectedSlot}</p>
            </div>
            <Link to="/patient-dashboard">
              <Button className="mt-6 bg-gradient-hero text-primary-foreground hover:opacity-90">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-10">
        <Link to="/patient-dashboard" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>

        <div className="max-w-2xl mx-auto">
          <h1 className="font-display text-2xl font-bold text-foreground mb-6">Book Appointment</h1>

          {/* Doctor info */}
          <div className="bg-card rounded-xl border border-border p-5 shadow-card mb-6 flex items-center gap-4">
            <div className="h-14 w-14 rounded-xl bg-gradient-hero flex items-center justify-center text-lg font-bold text-primary-foreground">
              {doctor.avatar}
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground">{doctor.name}</h3>
              <p className="text-sm text-primary">{doctor.specialization}</p>
            </div>
          </div>

          {/* Date picker */}
          <div className="bg-card rounded-xl border border-border p-5 shadow-card mb-6">
            <h3 className="font-display font-semibold text-foreground mb-3">Select Date</h3>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  disabled={(d) => d < new Date()}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time slots */}
          <div className="bg-card rounded-xl border border-border p-5 shadow-card mb-6">
            <h3 className="font-display font-semibold text-foreground mb-3">Select Time Slot</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={cn(
                    "py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors",
                    selectedSlot === slot
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-foreground border-border hover:bg-muted"
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Confirm */}
          <Button
            className="w-full bg-gradient-hero text-primary-foreground hover:opacity-90"
            size="lg"
            disabled={!date || !selectedSlot}
            onClick={() => setConfirmed(true)}
          >
            Confirm Appointment
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
