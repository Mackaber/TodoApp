export default function Todos({ todos }) {
    return (
        <ul>
            {todos.map(({_id, name}) => (
                <li key={_id}>{name}</li>
            ))}
        </ul>
    )
}