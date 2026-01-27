export default function Error({ title, errorMessage, onRetry }) {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="rounded-lg bg-white p-4 shadow-sm">
        <h3>{title}</h3>
        <p className=" gap-3 text-gray-700">{errorMessage}</p>
        <button onClick={onRetry}>Try Again</button>
      </div>
    </div>
  )
}
