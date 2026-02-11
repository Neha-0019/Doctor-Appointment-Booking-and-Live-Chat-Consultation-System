import type { ChatConversation } from "@/data/mockData";

interface ChatListProps {
  conversations: ChatConversation[];
  activeId: string | null;
  onSelect: (conv: ChatConversation) => void;
}

const ChatList = ({ conversations, activeId, onSelect }: ChatListProps) => {
  return (
    <div className="flex flex-col">
      <div className="px-4 py-3 border-b border-border">
        <h2 className="font-display font-semibold text-foreground">Messages</h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        {conversations.map((conv) => (
          <button
            key={conv.id}
            onClick={() => onSelect(conv)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors border-b border-border ${
              activeId === conv.id ? "bg-secondary" : "hover:bg-muted"
            }`}
          >
            <div className="h-10 w-10 rounded-full bg-gradient-hero flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0">
              {conv.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="font-medium text-sm text-foreground truncate">{conv.name}</p>
                <span className="text-[10px] text-muted-foreground shrink-0">{conv.time}</span>
              </div>
              <p className="text-xs text-muted-foreground truncate">{conv.lastMessage}</p>
            </div>
            {conv.unread > 0 && (
              <span className="h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center shrink-0">
                {conv.unread}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatList;
