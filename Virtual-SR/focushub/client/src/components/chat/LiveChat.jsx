import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useChat } from '../../hooks/useChat';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import LoadingSpinner from '../ui/LoadingSpinner';

export default function LiveChat({ roomId }) {
  const { messages, typingUsers, loading, sendMessage, notifyTyping, currentUserId } = useChat(roomId);
  const bottomRef = useRef(null);
  const containerRef = useRef(null);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [newMsgCount, setNewMsgCount] = useState(0);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (isAtBottom) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
      setNewMsgCount(0);
    } else {
      setNewMsgCount((c) => c + 1);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length]);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
    setIsAtBottom(atBottom);
    if (atBottom) setNewMsgCount(0);
  };

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    setIsAtBottom(true);
    setNewMsgCount(0);
  };

  return (
    <div className="flex flex-col h-full min-h-[400px] max-h-[500px]">
      {/* Messages */}
      <div ref={containerRef} onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
        {loading ? (
          <div className="flex justify-center py-8"><LoadingSpinner /></div>
        ) : messages.length === 0 ? (
          <p className="text-center text-white/30 text-sm py-8">No messages yet. Say hi! 👋</p>
        ) : (
          messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} isOwn={msg.user.id === currentUserId} />
          ))
        )}

        {/* Typing indicator */}
        {typingUsers.length > 0 && (
          <div className="flex items-center gap-2 text-white/40 text-xs">
            <div className="flex gap-0.5">
              {[0,1,2].map((i) => (
                <span key={i} className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
            <span>{typingUsers.length === 1 ? 'Someone is' : 'People are'} typing...</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* New messages badge */}
      {!isAtBottom && newMsgCount > 0 && (
        <button onClick={scrollToBottom}
          className="mx-4 mb-2 flex items-center justify-center gap-1 text-xs text-primary-300 bg-primary-600/20 border border-primary-500/30 rounded-full py-1 px-3 hover:bg-primary-600/30 transition-colors">
          <ChevronDown className="w-3 h-3" /> {newMsgCount} new message{newMsgCount > 1 ? 's' : ''}
        </button>
      )}

      {/* Input */}
      <div className="p-3 border-t border-white/10">
        <ChatInput onSend={sendMessage} onTyping={notifyTyping} />
      </div>
    </div>
  );
}
