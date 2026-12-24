import { useReducer, useState } from "react";

const initialTodos = [
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Practice useState", completed: true },
    { id: 3, text: "Learn useReducer", completed: false }
];

function todoReducer(state, action) {

    switch (action.type) {

        case "ADD_TODO":
            return [
                ...state,
                {
                    id: Date.now(),
                    text: action.payload,
                    completed: false
                }
            ];

        case "DELETE_TODO":
            return state.filter(
                (todo) => todo.id !== action.payload
            );

        case "TOGGLE_TODO":
            return state.map((todo) =>
                todo.id === action.payload
                    ? { ...todo, completed: !todo.completed }
                    : todo
            );

        default:
            return state;
    }
}

function TodoList() {

    const [todos, dispatch] = useReducer(
        todoReducer,
        initialTodos
    );

    const [task, setTask] = useState("");

    function addTask(e) {
        e.preventDefault();

        if (!task.trim()) {
            alert("Please enter a task");
            return;
        }

        dispatch({
            type: "ADD_TODO",
            payload: task
        });

        setTask("");
    }

    return (
        <div className="card shadow p-4">

            <h2 className="text-primary text-center mb-4">
                To-Do List
            </h2>

            <form onSubmit={addTask} className="d-flex mb-4">

                <input
                    type="text"
                    className="form-control me-2"
                    placeholder="Enter your task"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                />

                <button className="btn btn-primary">
                    Add
                </button>

            </form>

            <ul className="list-group">

                {todos.length === 0 ? (
                    <li className="list-group-item text-center">
                        No tasks available
                    </li>
                ) : (

                    todos.map((todo) => (

                        <li
                            key={todo.id}
                            className="list-group-item d-flex justify-content-between align-items-center"
                        >

                            <span
                                onClick={() =>
                                    dispatch({
                                        type: "TOGGLE_TODO",
                                        payload: todo.id
                                    })
                                }
                                className={`flex-grow-1 ${todo.completed
                                    ? "text-decoration-line-through text-muted"
                                    : ""
                                    }`}
                                style={{ cursor: "pointer" }}
                            >
                                {todo.text}
                            </span>

                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() =>
                                    dispatch({
                                        type: "DELETE_TODO",
                                        payload: todo.id
                                    })
                                }
                            >
                                Delete
                            </button>
                        </li>
                    ))
                )}
            </ul>

            <p className="text-muted mt-3 mb-0">
                Total Tasks: {todos.length}
            </p>
            <p className="text-success mb-0">
                Completed: {todos.filter(todo => todo.completed).length}
            </p>
        </div>
    );
}

export default TodoList;
