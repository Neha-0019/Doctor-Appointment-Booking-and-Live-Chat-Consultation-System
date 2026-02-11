import { useState } from "react";
import { LayoutDashboard, Calendar, MessageCircle } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ChatList from "@/components/chat/ChatList";
import ChatWindow from "@/components/chat/ChatWindow";
import { conversations, chatMessages } from "@/data/mockData";
import type { ChatConversation } from "@/data/mockData";

const navItems = [
  { to: "/patient-dashboard", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { to: "/book-appointment", label: "Appointments", icon: <Calendar className="h-4 w-4" /> },
  { to: "/chat", label: "Chat", icon: <MessageCircle className="h-4 w-4" /> },
];

const Chat = () => {
  const [active, setActive] = useState<ChatConversation | null>(conversations[0]);

  return (
    <DashboardLayout navItems={navItems} title="Live Chat" userName="John Smith">
      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden flex h-[calc(100vh-10rem)]">
        {/* Left: conversation list */}
        <div className="w-72 border-r border-border hidden md:flex flex-col shrink-0">
          <ChatList conversations={conversations} activeId={active?.id ?? null} onSelect={setActive} />
        </div>

        {/* Mobile: show list or chat */}
        <div className="flex flex-col flex-1 md:hidden">
          {!active ? (
            <ChatList conversations={conversations} activeId={null} onSelect={setActive} />
          ) : (
            <>
              <button onClick={() => setActive(null)} className="px-4 py-2 text-sm text-primary font-medium border-b border-border text-left">
                ← Back to conversations
              </button>
              <ChatWindow conversation={active} messages={chatMessages} />
            </>
          )}
        </div>

        {/* Desktop chat window */}
        <div className="hidden md:flex flex-1">
          <ChatWindow conversation={active} messages={chatMessages} />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Chat;
