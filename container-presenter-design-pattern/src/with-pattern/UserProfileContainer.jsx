// 1. The Container Component is responsible for all the data related stuff only
import { useEffect, useState } from 'react'
import axios from 'axios'
import UserProfilePresenter from './UserProfilePresenter'
export default function UserProfileContainer({ userId }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [posts, setPosts] = useState([])
  const [postsLoading, setPostsLoading] = useState(true)

  // 1. DATA FETCHING PART
  const getUserData = async () => {
    try {
      const response = await axios.get(`/api/users/${userId}`)
      setLoading(false)
      setUser(response.data)
    } catch (error) {
      setError('There was error fetching user', error)
    } finally {
      setLoading(false)
    }
  }

  const getUserPosts = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/users/${userId}/posts`)
      setPostsLoading(false)
      setPosts(response.data)
      // setPosts([]) Case Study: When no post is available
    } catch (error) {
      setError('There was error fetching posts', error)
      setLoading(false)
    } finally {
      setPostsLoading(false)
    }
  }

  const updateUser = async updatedUserData => {
    try {
      const response = await axios.put(`/api/users/${userId}`, updatedUserData)
      setUser(response.data)
    } catch (error) {
      setError('There was an error updating user', error)
    } finally {
      setLoading(false)
    }
  }

  // The inequalities
  const handleRetry = () => {
    getUserData()
  }

  // This has to make an API call to the backend, so that should happen in the container here
  const handleSave = formData => {
    updateUser(formData)
  }

  // It all starts from here --- the data fetching part
  useEffect(() => {
    getUserData()
    getUserPosts()
  }, [userId])

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="mx-auto md:max-w-6xl rounded-lg bg-white p-4 shadow-sm md:p-6">
        <UserProfilePresenter
          user={user}
          posts={posts}
          loading={loading}
          error={error}
          postsLoading={postsLoading}
          onRetry={handleRetry}
          onSave={handleSave}
        />
      </div>
    </div>
  )
}
