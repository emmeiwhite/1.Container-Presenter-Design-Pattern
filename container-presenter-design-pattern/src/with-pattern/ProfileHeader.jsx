import { useState } from 'react'
import EditUserForm from './EditUserForm'

/**
 *  2. UI state stays as low as possible
 */
export default function ProfileHeader({ user, onSave }) {
  const [isEditing, setIsEditing] = useState(false)

  // 2. Behaviours & Logic within the page coupled with the page
  function handleEdit() {
    setIsEditing(true)
  }

  // 3. Behaviours & Logic within the page coupled with the page
  function handleEditCancel() {
    setIsEditing(false)
  }

  return (
    <div className="flex flex-col gap-4 md:flex-row">
      {/* Avatar */}
      {user && (
        <div className="md:w-3/12 flex justify-center">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="h-32 w-32 rounded-full object-cover"
          />
        </div>
      )}

      {/* User Info  */}

      {isEditing ? (
        <EditUserForm
          user={user}
          handleEditCancel={handleEditCancel}
          onSave={onSave}
        />
      ) : (
        <div className="rounded-lg bg-white p-4 shadow-sm md:w-9/12">
          <div className="flex flex-col  gap-3">
            <div className="flex-1">
              <div className="rounded-full text-2xl font-bold mb-5">{user?.name}</div>
              <div className="rounded mb-5">{user?.email}</div>
              <div className="rounded ">{user?.bio}</div>
            </div>
            <div className="flex gap-4">
              <button
                className="rounded-md bg-blue-600 px-5 cursor-pointer py-2 text-sm text-white"
                onClick={handleEdit}>
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
