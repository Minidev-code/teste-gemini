export function ChatActions({ onClear, messageCount }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 border-t border-gray-100 bg-white">
      <button
        onClick={onClear}
        disabled={messageCount === 0}
        className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors px-2 py-1 rounded-lg hover:bg-red-50"
        title="Limpar conversa"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
        Limpar
      </button>

      <span className="text-xs text-gray-400 ml-auto">
        {messageCount} {messageCount === 1 ? "mensagem" : "mensagens"}
      </span>
    </div>
  );
}
