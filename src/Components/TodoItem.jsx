function TodoItem({ todo, toggleComplete, deleteTodo, editTodo }) {
  return (
    <li className="flex justify-between items-center bg-gray-100 p-3 rounded mb-2">

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
        />

        <span className={todo.completed ? "line-through text-gray-400" : ""}>
          {todo.text}
        </span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => editTodo(todo.id)}
          className="text-blue-500"
        >
          ✏️
        </button>

        <button
          onClick={() => deleteTodo(todo.id)}
          className="text-red-500"
        >
          🗑
        </button>
      </div>

    </li>
  );
}

export default TodoItem;
