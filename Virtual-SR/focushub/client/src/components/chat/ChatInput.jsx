import { useState, useRef } from 'react';
import { Send, Smile } from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';

export default function ChatInput({ onSend, onTyping }) {
  const [text, setText] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const inputRef = useRef(null);

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText('');
    setShowEmoji(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const handleChange = (e) => {
    setText(e.target.value);
    onTyping();
  };

  const onEmojiClick = (emojiData) => {
    setText((prev) => prev + emojiData.emoji);
    inputRef.current?.focus();
  };

  return (
    <div className="relative">
      {/* Emoji picker */}
      {showEmoji && (
        <div className="absolute bottom-full right-0 mb-2 z-10">
          <EmojiPicker onEmojiClick={onEmojiClick} theme="dark"
            height={350} width={300} searchDisabled={false} />
        </div>
      )}

      <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2">
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          maxLength={1000}
          data-testid="chat-message-input"
          className="flex-1 bg-transparent text-white placeholder-white/40 text-sm outline-none"
        />
        <button onClick={() => setShowEmoji(!showEmoji)} data-testid="chat-emoji-btn"
          className="text-white/50 hover:text-white/80 transition-colors p-1">
          <Smile className="w-4 h-4" />
        </button>
        <button onClick={handleSend} disabled={!text.trim()} data-testid="chat-send-btn"
          className="text-primary-400 hover:text-primary-300 disabled:opacity-30 transition-colors p-1">
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
