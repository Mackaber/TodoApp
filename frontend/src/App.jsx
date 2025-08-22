import { useEffect, useState } from 'react'
import './App.css'
import NewTodo from './components/NewTodo'
import Todos from './components/Todos'
import { sendTodo, getTodos } from './services/todos'


function App() {
  const [todo, setTodo] = useState('')
  const [todos, setTodos] = useState([])

  useEffect(() => {
    async function fetchData() {
      const response = await getTodos()
      setTodos(response)
    }
    fetchData()
  }, [])

  const addTodo = async () => {
    const response = await sendTodo( todo )
    console.log(response)
    setTodos([...todos, response])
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
