export default function NewTodo({ setTodo, addTodo }) {
    return (
        <div>
            <input type="text" name="todo" id="todo" onChange={(e) => setTodo(e.target.value)} />
            <button type="submit" onClick={addTodo}>Add</button>
        </div>
    )
}