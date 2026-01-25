import { useEffect, useState } from 'react'
import axios from 'axios'
export default function UserProfile({ userId }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({})

  const getUserData = async () => {
    try {
      const response = await axios.get(`/api/users/${userId}`)
      setUser(response.data)
      setLoading(false)
    } catch (error) {
      setError('There was error fetching user')
      setLoading(false)
    }
  }

  useEffect(() => {
    getUserData()
  }, [userId])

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
      <div className="mx-auto md:w-6xl rounded-lg bg-white p-4 shadow-sm md:p-6">
        {isEditing ? (
          <h1>EDIT FORM GOES HERE</h1>
        ) : (
          <div className="flex flex-col gap-4 md:flex-row">
            {/* Avatar */}
            <div className="md:w-3/12 flex justify-center">
              <img
                src={user.avatar}
                alt={user.name}
                className="h-32 w-32 rounded-full object-cover"
              />
            </div>
            {/* User Info  */}
            <div className="rounded-lg bg-white p-4 shadow-sm w-9/12">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="rounded-full text-2xl font-bold mb-5">{user.name}</div>
                  <div className="rounded mb-5">{user.email}</div>
                  <div className="rounded ">{user.bio}</div>
                </div>
                <button className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white">
                  Edit
                </button>
                <button className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white">
                  Save
                </button>
              </div>
            </div>
          </div>
        )}

        <hr className="mt-10 text-gray-600" />

        {/* User Posts */}
        <h1 className="mt-6 text-2xl font-bold text-gray-600">User Posts</h1>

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
    </div>
  )
}
