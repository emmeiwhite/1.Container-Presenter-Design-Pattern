import { useState } from 'react'

/** 1. Forms own their drafts
 *  2. UI state stays as low as possible
 */
export default function ProfileHeader({ user, onSave }) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    bio: user.bio
  })

  // Form Fields handled --- Controlled Fields
  function handleChange(e) {
    const { name, value } = e.target

    setFormData(prev => {
      return { ...prev, [name]: value }
    })
  }

  // onSave must come from the container as it has to do with the saving of data in the database with put request | An API Call handling
  function onEditFormSubmit() {
    if (!formData) return
    onSave(formData)
  }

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
        <form onSubmit={onEditFormSubmit}>
          {/* Edit Form (static for now) */}
          <label htmlFor="username">
            <input
              className="mb-2 w-full rounded border p-2"
              placeholder="Name"
              onChange={handleChange}
              value={formData.name}
              name="name"
              id="username"
            />
          </label>

          <label htmlFor="email">
            <input
              className="mb-2 w-full rounded border p-2"
              placeholder="Email"
              onChange={handleChange}
              value={formData.email}
              name="email"
              id="email"
            />
          </label>

          <label htmlFor="bio">
            <textarea
              className="w-full rounded border p-2"
              rows={4}
              placeholder="Bio"
              onChange={handleChange}
              value={formData.bio}
              name="bio"
              id="bio"
            />
          </label>

          <div className="flex gap-5 mt-5">
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-5 cursor-pointer py-2 text-sm text-white">
              Save Changes
            </button>
            <button
              className="rounded-md bg-blue-600 px-5 cursor-pointer py-2 text-sm text-white"
              onClick={handleEditCancel}>
              Cancel Edit
            </button>
          </div>
        </form>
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
