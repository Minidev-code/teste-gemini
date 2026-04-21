export function ChatHeader() {
  return (
    <div className="flex items-center gap-9 px-10 py-3 border-b border-gray-200 bg-green-50">
      <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white text-sm font-bold">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8Xj3ep8ev96FXZWlpmKgKZDMWpHJEadprhw&s" alt="logo" />
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-800">Chat teste</p>
        <p className="text-xs text-green-500">alo</p>
      </div>
    </div>
  );
}
