export function ErrorBanner({ message }) {
  if (!message) return null;

  return (
    <div className="mx-4 mb-2 px-3 py-2 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600">
      {message}
    </div>
  );
}
