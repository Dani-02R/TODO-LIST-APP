export default function TodoItem({ tarea, toggleComplete, eliminarTarea }) {
    return (
        <div className="flex gap-5 p-3 bg-white shadow-sm rounded items-center">
            <input  className ="form-checkbox h-5 w-5 text-blue-600" type="checkbox" checked={tarea.completada} onChange={toggleComplete} />
            <span>{tarea.completada ? "✔️" : "❌"}</span>
            <span>{tarea.texto}</span>
            <button className="bg-red-400 text-white px-2 py-1 rounded ml-auto" onClick={eliminarTarea}>🗑️</button>
        </div>
    )
}