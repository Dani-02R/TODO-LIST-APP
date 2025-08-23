import { useState } from "react";
import TodoItem from "./TodoItem.jsx";

export default function App() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");

  const agregarTarea = () => {
    if (input.trim()) {
      setTareas([...tareas, { id: Date.now(), texto: input.trim(), completada: false }]);
    }
    setInput("");
  };

  const toggleComplete = (id) => {
    setTareas(tareas.map(tarea =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ));
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id));
  };

  return (
    <div className="max-w-md mx-auto mt-10 center p-4 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4 text-center ">Todo list</h1>
      <div className="flex gap-2 mb-4">
        <input value={input} type="text" placeholder="Agregar nueva tarea" onChange={(e) => setInput(e.target.value)} />
        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={agregarTarea}>
          Agregar
        </button>
        <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={() => setTareas([])}>
         Limpiar
        </button>
      </div>
      <div className="space-y-3">
        {tareas.map(tarea => (
          <TodoItem
            key={tarea.id}
            tarea={tarea}
            toggleComplete={() => toggleComplete(tarea.id)}
            eliminarTarea={() => eliminarTarea(tarea.id)}
          />
        ))}
      </div>
    </div>
  );
}