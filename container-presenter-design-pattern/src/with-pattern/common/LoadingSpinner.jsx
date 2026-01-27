export default function LoadingSpinner({ message }) {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Shinner Effect as Loading Spinner for now */}
      <div className="rounded-lg bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-gray-200 animate-pulse" />
          <div className="flex-1">
            <div className="h-4 w-32 rounded bg-gray-200 mb-2 animate-pulse" />
            <div className="h-3 w-24 rounded bg-gray-100 animate-pulse" />
          </div>
          <p>{message}</p>
        </div>
      </div>
    </div>
  )
}
