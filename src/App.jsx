import "./App.css";
import { useState } from "react";
import "./index.css";

function App() {
  let [todo, setTodo] = useState([]);

  let saveTodoapp = (e) => {
    e.preventDefault();
    let toname = e.target.toname.value.trim();

    if (!todo.includes(toname)) {
      let finallist = [...todo, toname];
      setTodo(finallist);
    } else {
      alert("already exist");
    }
  };

  let list = todo.map((value, index) => {
    return (
      <Todolistitem
        key={index}
        value={value}
        todo={todo}
        setTodo={setTodo}
        indexnumber={index}
      />
    );
  });
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
      <div className="max-w-md w-full text-center">
        {/* Title */}
        <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-blue-300 via-blue-400 to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
          ToDo App
        </h1>

        <p className="text-blue-300/80 mb-8">
          Organize your day. Boost your productivity.
        </p>

        {/* Form */}
        <form className="flex gap-3 justify-center" onSubmit={saveTodoapp}>
          <input
            type="text"
            placeholder="Enter your task..."
            name="toname"
            className="flex-1 px-4 py-2 rounded-xl border border-blue-700 bg-blue-900/70 text-white placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-blue-500/50"
          >
            Save
          </button>
        </form>
        <ul className="m-0 p-0 list-none mt-4 space-y-3">{list}</ul>
      </div>
    </div>
  );
}


function Todolistitem({ value, todo, setTodo, indexnumber }) {
  let [status, setStatus] = useState(false);
  console.log(indexnumber);
  let deleterow = () => {
    const updatedTodo = todo.filter((value, index) => index !== indexnumber);
    setTodo(updatedTodo);
  };

  let checkStatus = () => {
    setStatus(!status);
  };
  return (
    <li className="flex items-center justify-between px-4 py-2 bg-blue-800/70 rounded-lg hover:bg-blue-700 transition">
      <span
        style={
          status
            ? {
                textDecoration: "line-through",
                color: "black",
                backgroundColor: "yellow",
              }
            : {}
        }
        className="text-blue-200 font-medium"
        onClick={checkStatus}
      >
        {indexnumber + 1} {value}
      </span>

      <span
        onClick={deleterow}
        className="cursor-pointer text-red-400 hover:text-red-600 ml-4"
      >
        &times;
      </span>
    </li>
  );
}

export default App;