import React, { useState,useEffect } from "react";
import "./TodoApp.css";

const TodoApp = () => {
  const [input, setInput] = useState("");
  const [items, setItems] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (event) => {
    setInput(event.target.value);
  };

  useEffect(()=>{
    console.log("it's worked");

  },)


  const handleSubmit = (event) => {
    event.preventDefault();

    if (input.trim() === "") return;

    if (editIndex !== null) {
      const updatedItems = [...items];
      updatedItems[editIndex].text = input;
      setItems(updatedItems);
      setInput("");
      setEditIndex(null);
    } else {
      const newItem = { text: input, completed: false };
      setItems([...items, newItem]);
      setInput("");
    }
  };

  const deleteItem = (indexToDelete) => {
    const filteredItems = items.filter((_, index) => index !== indexToDelete);
    setItems(filteredItems);
  };

  const editItem = (indexToEdit) => {
    setInput(items[indexToEdit].text);
    setEditIndex(indexToEdit);
  };

  const toggleCompleted = (index) => {
    const updatedItems = [...items];
    updatedItems[index].completed = !updatedItems[index].completed;
    setItems(updatedItems);
  };

  return (
    <div className="todo-container">
      <form className="input-section" onSubmit={handleSubmit}>
        <h1>Todo App</h1>
        <input
          value={input}
          onChange={handleChange}
          type="text"
          placeholder="Enter items and press Enter.."
        />
      </form>

      <ul>
        {items.map((item, index) => (
          <li key={index} className={item.completed ? "completed" : ""}>
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleCompleted(index)}
            />
            <span>{item.text}</span>
            <div className="buttons">
              <i
                className="fas fa-edit"
                onClick={() => editItem(index)}
              ></i>
              <i
                className="fas fa-trash-alt"
                onClick={() => deleteItem(index)}
              ></i>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
