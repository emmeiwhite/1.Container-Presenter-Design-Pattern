import LoadingSpinner from './common/LoadingSpinner'
import PostLists from './PostLists'
import ProfileHeader from './ProfileHeader'

// 2. The Presenter Component is all about UI, and local UI conditional renders
export default function UserProfilePresenter({
  user,
  posts,
  error,
  loading,
  postsLoading,
  onRetry
}) {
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
    <div>
      <ProfileHeader user={user} />
      <PostLists
        posts={posts}
        postsLoading={postsLoading}
      />
    </div>
  )
}
