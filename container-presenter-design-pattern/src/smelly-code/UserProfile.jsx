import { useState } from 'react'

export default function UserProfile({ userId }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gray-200 animate-pulse" />
            <div className="flex-1">
              <div className="h-4 w-32 rounded bg-gray-200 mb-2 animate-pulse" />
              <div className="h-3 w-24 rounded bg-gray-100 animate-pulse" />
            </div>
            <button className="rounded-md bg-gray-100 px-3 py-1.5 text-sm text-gray-100 ">
              Edit
            </button>
            <button className="rounded-md bg-gray-100 px-3 py-1.5 text-sm text-white">Save</button>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3 text-gray-700">Error Loading Data ...</div>
        </div>
      </div>
    )
  }
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* User Details */}
      <div className="rounded-lg bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full"></div>
          <div className="flex-1">
            <div className="h-4 w-32 rounded mb-2"></div>
            <div className="h-3 w-24 rounded "></div>
          </div>
          <button className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white">Edit</button>
          <button className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white">Save</button>
        </div>
      </div>

      {/* User Posts */}
      <div className="mt-4 space-y-3">
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <div className="h-4 w-3/4 rounded bg-gray-200 mb-2" />
          <div className="h-3 w-full rounded bg-gray-100" />
        </div>
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <div className="h-4 w-2/3 rounded bg-gray-200 mb-2" />
          <div className="h-3 w-full rounded bg-gray-100" />
        </div>
      </div>
    </div>
  )
}
