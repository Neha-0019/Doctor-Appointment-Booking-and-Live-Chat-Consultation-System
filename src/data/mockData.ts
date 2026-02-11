export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  availability: string;
  avatar: string;
  rating: number;
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialization: string;
  date: string;
  time: string;
  status: "confirmed" | "pending" | "completed" | "cancelled";
}

export interface ChatConversation {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  avatar: string;
  role: "patient" | "doctor";
}

export interface ChatMessage {
  id: string;
  sender: "me" | "other";
  text: string;
  time: string;
}

export const doctors: Doctor[] = [
  { id: "1", name: "Dr. Sarah Johnson", specialization: "Cardiologist", experience: 12, availability: "Mon - Fri", avatar: "SJ", rating: 4.9 },
  { id: "2", name: "Dr. Michael Chen", specialization: "Dermatologist", experience: 8, availability: "Mon - Thu", avatar: "MC", rating: 4.7 },
  { id: "3", name: "Dr. Emily Davis", specialization: "Neurologist", experience: 15, availability: "Tue - Sat", avatar: "ED", rating: 4.8 },
  { id: "4", name: "Dr. James Wilson", specialization: "Orthopedic", experience: 10, availability: "Mon - Fri", avatar: "JW", rating: 4.6 },
  { id: "5", name: "Dr. Lisa Anderson", specialization: "Pediatrician", experience: 7, availability: "Wed - Sun", avatar: "LA", rating: 4.9 },
  { id: "6", name: "Dr. Robert Martinez", specialization: "Psychiatrist", experience: 20, availability: "Mon - Fri", avatar: "RM", rating: 4.5 },
];

export const appointments: Appointment[] = [
  { id: "1", doctorName: "Dr. Sarah Johnson", specialization: "Cardiologist", date: "2026-02-15", time: "10:00 AM", status: "confirmed" },
  { id: "2", doctorName: "Dr. Michael Chen", specialization: "Dermatologist", date: "2026-02-18", time: "2:30 PM", status: "pending" },
  { id: "3", doctorName: "Dr. Emily Davis", specialization: "Neurologist", date: "2026-01-20", time: "11:00 AM", status: "completed" },
  { id: "4", doctorName: "Dr. James Wilson", specialization: "Orthopedic", date: "2026-01-10", time: "9:00 AM", status: "cancelled" },
];

export const conversations: ChatConversation[] = [
  { id: "1", name: "Dr. Sarah Johnson", lastMessage: "Your test results look good!", time: "2 min ago", unread: 2, avatar: "SJ", role: "doctor" },
  { id: "2", name: "Dr. Michael Chen", lastMessage: "Please apply the cream twice daily.", time: "1 hour ago", unread: 0, avatar: "MC", role: "doctor" },
  { id: "3", name: "John Smith", lastMessage: "Thank you, Doctor!", time: "3 hours ago", unread: 1, avatar: "JS", role: "patient" },
];

export const chatMessages: ChatMessage[] = [
  { id: "1", sender: "other", text: "Hello! How are you feeling today?", time: "10:00 AM" },
  { id: "2", sender: "me", text: "Hi Doctor, I've been having some chest discomfort lately.", time: "10:02 AM" },
  { id: "3", sender: "other", text: "I see. Can you describe the discomfort? Is it sharp or dull?", time: "10:03 AM" },
  { id: "4", sender: "me", text: "It's more of a dull ache, especially after meals.", time: "10:05 AM" },
  { id: "5", sender: "other", text: "That could be related to acid reflux. I'll prescribe some medication. Also, let's schedule a follow-up.", time: "10:07 AM" },
  { id: "6", sender: "me", text: "Thank you, Doctor. When should I come in?", time: "10:08 AM" },
  { id: "7", sender: "other", text: "Your test results look good! Let's meet next week.", time: "10:10 AM" },
];

export const specializations = [
  "All Specializations",
  "Cardiologist",
  "Dermatologist",
  "Neurologist",
  "Orthopedic",
  "Pediatrician",
  "Psychiatrist",
  "General Physician",
];

export const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
];

export const adminStats = {
  totalDoctors: 24,
  totalPatients: 156,
  totalAppointments: 342,
  pendingApprovals: 5,
};

export const pendingDoctors = [
  { id: "1", name: "Dr. Alex Turner", specialization: "ENT Specialist", experience: 5, email: "alex@mail.com" },
  { id: "2", name: "Dr. Maria Garcia", specialization: "Ophthalmologist", experience: 9, email: "maria@mail.com" },
  { id: "3", name: "Dr. Kevin Brown", specialization: "Urologist", experience: 3, email: "kevin@mail.com" },
];

export const allUsers = [
  { id: "1", name: "John Smith", email: "john@mail.com", role: "Patient", status: "Active" },
  { id: "2", name: "Dr. Sarah Johnson", email: "sarah@mail.com", role: "Doctor", status: "Active" },
  { id: "3", name: "Jane Doe", email: "jane@mail.com", role: "Patient", status: "Active" },
  { id: "4", name: "Dr. Michael Chen", email: "michael@mail.com", role: "Doctor", status: "Active" },
  { id: "5", name: "Admin User", email: "admin@mail.com", role: "Admin", status: "Active" },
];
