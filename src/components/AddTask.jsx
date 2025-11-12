import { useState } from "react";
import { addTask } from "../features/todo/todoSlice";
import { useDispatch } from "react-redux";
import { v4 as uuidv4 } from "uuid";

const AddTask = () => {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (input.trim() === "") {
      return alert("please enter the content to add");
    }
    dispatch(
      addTask({
        id: uuidv4(),
        input: input,
        createdAt: new Date().toLocaleString(),
      })
    );
    setInput("");
  };

  return (
    <div className="grid p-4">
      <textarea
        value={input}
        className="bg-white focus:outline-0 p-2 rounded-md placeholder:font-mono"
        type="text"
        name=""
        id=""
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task..."
      />
      <button
        onClick={handleAdd}
        className="bg-amber-100 mt-2 p-2 font-semibold rounded-4xl cursor-pointer hover:gb-amber-500 transition-colors duration-300"
      >
        Add
      </button>
    </div>
  );
};

export default AddTask;
