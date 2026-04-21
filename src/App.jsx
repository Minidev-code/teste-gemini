import { ChatHeader } from "./components/ChatHeader";
import { MessageList } from "./components/MessageList";
import { ChatActions } from "./components/ChatActions";
import { ErrorBanner } from "./components/ErrorBanner";
import { ChatInput } from "./components/ChatInput";
import { useChat } from "./hooks/useChat";


const API_KEY = "AIzaSyBJ7ToFgzM9U26p5B3TL-Khw9FFzU97pFs";

export default function App() {
  const { messages, isLoading, error, sendMessage, clearChat } = useChat(API_KEY);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-xl h-[600px] bg-white rounded-2xl shadow-lg flex flex-col overflow-hidden">
        <ChatHeader />
        <MessageList messages={messages} isLoading={isLoading} />
        <ChatActions onClear={clearChat} messageCount={messages.length} />
        <ErrorBanner message={error} />
        <ChatInput onSend={sendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}
