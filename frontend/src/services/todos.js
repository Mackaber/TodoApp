const API = 'http://localhost:3000'

export async function getTodos() {
    const response = await fetch(`${API}/todos`)
    return await response.json()
}

export async function sendTodo(todo) {
    const response = await fetch(`${API}/todos`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ todo })
    })
    const newTodo = await response.json()
    return newTodo
}