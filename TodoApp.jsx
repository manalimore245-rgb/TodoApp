import React, { useState } from "react";
import './TodoApp.css';

function Todo() {
  const [name, setName] = useState("");
  const [state, setState] = useState([]);
  const [editVal, setEditVal] = useState(null);

  function addName(e) {
    setName(e.target.value);
  }

  function deleteBtn(id) {
    const del = state.filter((el, i) => i !== id);
    setState(del);
  }

  function editBtn(id) {
    setEditVal(id);
    setName(state[id]);
  }

  function saveEdit() {
    const updated = state.map((el, i) => (i === editVal ? name : el));

    setState(updated);
    setEditVal(null);
    setName("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "") return;

    if (editVal !== null) {
      saveEdit();
    } else {
      setState([...state, name]);
    }

    setName("");
  }

  return (
    <div className="todo-container">
      <h2 className="title">Todo App</h2>

      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          placeholder="Write your task..."
          value={name}
          onChange={addName}
          className="todo-input"
        />

        <button type="submit" className="btn add-btn">
          {editVal !== null ? "Save" : "Add"}
        </button>
      </form>

      <div className="todo-list">
        {state.map((el, i) => (
          <div key={i} className="todo-item">
            <span className="item-text">{el}</span>

            <div className="btn-group">
              <button className="icon-btn edit-btn" onClick={() => editBtn(i)}>
                Edit
              </button>

              <button
                className="icon-btn delete-btn"
                onClick={() => deleteBtn(i)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Todo;
