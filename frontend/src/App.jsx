import { useState } from 'react'
import './App.css'
import NewTodo from './components/NewTodo'
import Todos from './components/Todos'
import { sendTodo } from './services/todos'

const hardcoded_todos = [
  "todo 1",
  "todo 2",
  "todo 3"
]

function App() {
  const [todo, setTodo] = useState('')
  const [todos, setTodos] = useState(hardcoded_todos)

  const addTodo = async () => {
    const response = await sendTodo( todo )
    console.log(response)
    setTodos([...todos, response.todo])
    setTodo('')
  }


  return (
    <>
      <h1>Todo App</h1>
      <NewTodo todo={todo} setTodo={setTodo} addTodo={addTodo} />
      <Todos todos={todos} />
    </>
  )
}

export default App
