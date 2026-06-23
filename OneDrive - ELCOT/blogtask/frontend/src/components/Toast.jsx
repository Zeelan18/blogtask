function Toast({ message, type = 'info' }) {
  const color = type === 'error' ? 'bg-red-500' : 'bg-indigo-600';
  return (
    <div className={`fixed right-4 top-4 rounded-2xl px-4 py-3 text-white shadow-lg ${color}`}>
      {message}
    </div>
  );
}

export default Toast;
