import { useState } from 'react'
import EditUserForm from './EditUserForm'
import UserInfo from './UserInfo'
import Avator from './common/Avator'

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
      {user && <Avator user={user} />}

      {/* User Info  */}

      {isEditing ? (
        <EditUserForm
          user={user}
          handleEditCancel={handleEditCancel}
          onSave={onSave}
        />
      ) : (
        <UserInfo
          user={user}
          handleEdit={handleEdit}
        />
      )}
    </div>
  )
}
