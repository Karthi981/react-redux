import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  changeTodoStatus,
  removeTodo,
} from "../features/todos/todosSlice";

const columns = [
  { id: "unassigned", title: "Not assigned" },
  { id: "pending", title: "Pending" },
  { id: "completed", title: "Completed" },
];

export default function TodosPage() {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.items);
  const [text, setText] = useState("");
  const [draggedId, setDraggedId] = useState(null);

  function addNewTodo(e) {
    e.preventDefault();
    dispatch(addTodo(text));
    setText("");
  }

  function dropTodo(e, status) {
    e.preventDefault();
    if (draggedId !== null) {
      dispatch(changeTodoStatus({ id: draggedId, status }));
    }
    setDraggedId(null);
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-5 text-2xl text-gray-800">Todos</h1>

      <form onSubmit={addNewTodo} className="mb-6 flex gap-2">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Add a todo"
          className="min-w-0 flex-1 rounded border border-gray-400 px-3 py-2"
        />
        <button
          type="submit"
          className="rounded bg-black px-4 py-2 text-sm text-white"
        >
          Add
        </button>
      </form>

      <div className="grid gap-4 md:grid-cols-3">
        {columns.map((column, index) => {
          const columnTodos = todos.filter((todo) => todo.status === column.id);

          return (
            <section
              key={column.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => dropTodo(e, column.id)}
              className="min-h-72 border border-gray-300 bg-gray-100 p-3"
            >
              <h2 className="mb-3 font-medium text-gray-800">
                {column.title} ({columnTodos.length})
              </h2>

              <div className="space-y-2">
                {columnTodos.map((todo) => (
                  <div
                    key={todo.id}
                    draggable
                    onDragStart={() => setDraggedId(todo.id)}
                    onDragEnd={() => setDraggedId(null)}
                    className="flex items-center gap-2 border border-gray-300 bg-white p-3"
                  >
                    <span className="cursor-grab text-gray-400" title="Drag">
                      ::
                    </span>
                    <span
                      className={`min-w-0 flex-1 text-sm ${column.id === "completed" ? "text-gray-500 line-through" : "text-gray-800"}`}
                    >
                      {todo.text}
                    </span>
                    <button
                      type="button"
                      onClick={() => dispatch(removeTodo(todo.id))}
                      className="text-xs text-gray-600 hover:text-black"
                    >
                      Delete
                    </button>
                  </div>
                ))}

                {columnTodos.length === 0 && (
                  <p className="py-4 text-center text-xs text-gray-500">
                    Drop todos here
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
