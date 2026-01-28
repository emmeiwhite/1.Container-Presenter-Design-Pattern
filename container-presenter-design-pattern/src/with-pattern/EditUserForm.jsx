import { useState } from 'react'

export default function EditUserForm({ user, handleEditCancel, onSave }) {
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

  return (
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
  )
}
