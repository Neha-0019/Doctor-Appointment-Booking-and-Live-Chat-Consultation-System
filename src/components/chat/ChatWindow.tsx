import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ChatMessage, ChatConversation } from "@/data/mockData";

interface ChatWindowProps {
  conversation: ChatConversation | null;
  messages: ChatMessage[];
}

const ChatWindow = ({ conversation, messages }: ChatWindowProps) => {
  const [input, setInput] = useState("");
  const [localMessages, setLocalMessages] = useState(messages);

  const handleSend = () => {
    if (!input.trim()) return;
    setLocalMessages([
      ...localMessages,
      { id: Date.now().toString(), sender: "me", text: input, time: "Just now" },
    ]);
    setInput("");
  };

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground">
        <p>Select a conversation to start chatting</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-gradient-hero flex items-center justify-center text-xs font-bold text-primary-foreground">
          {conversation.avatar}
        </div>
        <div>
          <p className="font-display font-semibold text-sm text-foreground">{conversation.name}</p>
          <p className="text-xs text-success">Online</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {localMessages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                msg.sender === "me"
                  ? "bg-primary text-primary-foreground rounded-br-md"
                  : "bg-secondary text-secondary-foreground rounded-bl-md"
              }`}
            >
              <p>{msg.text}</p>
              <p className={`text-[10px] mt-1 ${msg.sender === "me" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-border flex gap-2">
        <Input
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          className="flex-1"
        />
        <Button size="icon" onClick={handleSend} className="bg-gradient-hero text-primary-foreground hover:opacity-90 shrink-0">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default ChatWindow;
