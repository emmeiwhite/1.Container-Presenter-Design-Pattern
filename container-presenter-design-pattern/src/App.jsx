// import UserProfile from './smelly-code/UserProfile'
import UserProfileContainer from './with-pattern/UserProfileContainer'

function App() {
  return (
    <div>
      {/* <UserProfile userId={1} /> */}
      <UserProfileContainer userId={1} />
    </div>
  )
}

export default App
