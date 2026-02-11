import { Star, Clock, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import type { Doctor } from "@/data/mockData";

const DoctorCard = ({ doctor }: { doctor: Doctor }) => {
  return (
    <div className="bg-card rounded-xl border border-border p-5 shadow-card hover:shadow-card-hover transition-all duration-300 group">
      <div className="flex items-start gap-4">
        <div className="h-14 w-14 rounded-xl bg-gradient-hero flex items-center justify-center text-lg font-bold text-primary-foreground shrink-0">
          {doctor.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
            {doctor.name}
          </h3>
          <p className="text-sm text-primary font-medium">{doctor.specialization}</p>
          <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {doctor.experience} yrs
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {doctor.availability}
            </span>
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3 text-warning" />
              {doctor.rating}
            </span>
          </div>
        </div>
      </div>
      <Link to={`/book-appointment?doctor=${doctor.id}`}>
        <Button size="sm" className="w-full mt-4 bg-gradient-hero text-primary-foreground hover:opacity-90">
          Book Appointment
        </Button>
      </Link>
    </div>
  );
};

export default DoctorCard;
