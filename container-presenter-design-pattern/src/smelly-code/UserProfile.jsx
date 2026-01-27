import { useEffect, useState } from 'react'
import axios from 'axios'
import LoadingSpinner from '../with-pattern/common/LoadingSpinner'
import Error from '../with-pattern/common/Error'
export default function UserProfile({ userId }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({})
  const [posts, setPosts] = useState([])
  const [postsLoading, setPostsLoading] = useState(true)

  // 1. DATA FETCHING PART
  const getUserData = async () => {
    try {
      const response = await axios.get(`/api/users/${userId}`)
      setLoading(false)
      setUser(response.data)

      setFormData({
        name: response.data.name,
        email: response.data.email,
        bio: response.data.bio
      })
    } catch (error) {
      setError('There was error fetching user', error)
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

  // 2. Behaviours & Logic within the page coupled with the page
  function handleEdit() {
    setIsEditing(true)
  }

  // 3. Behaviours & Logic within the page coupled with the page
  function handleEditCancel() {
    setIsEditing(false)
  }

  function onEditFormSubmit() {
    if (!formData) return
    setIsEditing(false)
    setFormData(formData)
  }

  function onRetry() {
    getUserData()
  }

  function makeAPICallInContainer() {
    // for now let's toggle edit state only
    setIsEditing(false)
  }
  useEffect(() => {
    getUserData()
    getUserPosts()
  }, [userId])

  if (loading) {
    return <LoadingSpinner message={'loading user profile ...'} />
  }

  if (error) {
    return (
      <Error
        error={error}
        onRetry={onRetry}
        title={'Oops! Something went wrong!'}
      />
    )
  }
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="mx-auto md:max-w-6xl rounded-lg bg-white p-4 shadow-sm md:p-6">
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
              <input
                className="mb-2 w-full rounded border p-2"
                placeholder="Name"
              />
              <input
                className="mb-2 w-full rounded border p-2"
                placeholder="Email"
              />
              <textarea
                className="w-full rounded border p-2"
                rows={4}
                placeholder="Bio"
              />
              <div className="flex gap-4">
                <button
                  type="button"
                  className="rounded-md bg-blue-600 px-5 cursor-pointer py-2 text-sm text-white"
                  onClick={makeAPICallInContainer}>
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

        <hr className="mt-10 text-gray-600" />

        {/* User Posts */}
        <h1 className="mt-6 text-2xl font-bold text-gray-600">User Posts</h1>

        {postsLoading ? (
          <div className="mt-4 space-y-3">
            <h2>Loading Posts ...</h2>
            <div className="rounded-lg bg-white p-4 shadow-sm">
              <div className="h-4 w-3/4 rounded bg-gray-200 mb-2" />
              <div className="h-3 w-full rounded bg-gray-100"></div>
            </div>

            <div className="rounded-lg bg-white p-4 shadow-sm">
              <div className="h-4 w-2/3 rounded bg-gray-200 mb-2" />
              <div className="h-3 w-full rounded bg-gray-100" />
            </div>

            {/* But what manages the Loader now here  */}
          </div>
        ) : posts.length === 0 ? (
          <div className="mt-4 space-y-3">
            <p>Create Your First Post</p>
          </div>
        ) : (
          posts.map(post => {
            const { id, title, excerpt, createdAt, readTime, likes, comments, tags } = post

            return (
              <div
                key={id}
                className="rounded-lg bg-white p-5 shadow-sm hover:shadow-md transition">
                {/* Title */}
                <h2 className="text-lg font-semibold text-gray-900 mb-1">{title}</h2>

                {/* Meta */}
                <div className="text-sm text-gray-500 mb-2">
                  {new Date(createdAt).toLocaleDateString()} · {readTime}
                </div>

                {/* Excerpt */}
                <p className="text-gray-700 mb-4">{excerpt}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {tags.map(tag => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex gap-4">
                    <span>👍 {likes}</span>
                    <span>💬 {comments}</span>
                  </div>

                  <button className="text-blue-600 font-medium hover:underline">Read more →</button>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
