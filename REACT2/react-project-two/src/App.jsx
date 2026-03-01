import './App.css'
import UserCard from './components/UserCard'
import love from '../src/assets/love.jpg'

function App() {
  return (
   <div className='container'>
   <UserCard name="Love1" Des="desc1" image={love} style={{"border-radius":"10px"}}></UserCard>
   <UserCard name="Love2" Des="desc2" image={love} style={{"border-radius":"10px"}}></UserCard>
   <UserCard name="Love3" Des="desc3" image={love} style={{"border-radius":"10px"}}></UserCard>
   </div>
  )
}

export default App
