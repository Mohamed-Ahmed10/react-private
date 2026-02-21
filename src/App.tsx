import { useState } from 'react'
import './App.css'
import Card from './components/Card'
import TodoList from './components/Todo'
import About from './views/About'

function App() {
  let data = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.";
  let myCourse = "React JS";
  // let username = "Yahia "
  let [username, setUsername] = useState<string>("Yahia")

  const handleUsername = () => {
    // username = "Mohamed"
    setUsername("Mohamed")
    console.log(username)
  }

  return (
    <>
      {username}
      <button onClick={handleUsername}>Change</button>
      <hr />
      <Card>
        <p>This is content inside the card</p>
      </Card>
      <TodoList />
      <hr />
      <About custom={data} course={myCourse} />
    </>
  )
}

export default App
