import { useSelector, useDispatch } from "react-redux";
import { toggleDone, editTask, setFilter } from "../features/todo/todoSlice";
import { useState } from "react";

const ListTask = () => {
  const { userTodo, filter } = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState(null);
  const [newText, setNewText] = useState("");

  const filteredTodos = userTodo.filter((item) => {
    if (filter === "done") return item.done;
    if (filter === "notDone") return !item.done;
    return true;
  });

  return (
    <div className="mt-4">
      {/* Filter Buttons */}
      <div className="flex gap-3 mb-3 justify-center">
        <button
          className={`p-2 rounded-md ${
            filter === "all" ? "bg-amber-400" : "bg-amber-200"
          }`}
          onClick={() => dispatch(setFilter("all"))}
        >
          All
        </button>
        <button
          className={`p-2 rounded-md ${
            filter === "done" ? "bg-amber-400" : "bg-amber-200"
          }`}
          onClick={() => dispatch(setFilter("done"))}
        >
          Done
        </button>
        <button
          className={`p-2 rounded-md ${
            filter === "notDone" ? "bg-amber-400" : "bg-amber-200"
          }`}
          onClick={() => dispatch(setFilter("notDone"))}
        >
          Not Done
        </button>
      </div>

      {/* Task List */}
      {filteredTodos.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b border-gray-400 py-2"
        >
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => dispatch(toggleDone(item.id))}
            />
            {editingId === item.id ? (
              <input
                className="p-1 border rounded-md"
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
              />
            ) : (
              <p
                className={`${
                  item.done ? "line-through text-gray-500" : "text-black"
                }`}
              >
                {item.input}
              </p>
            )}
          </div>

          <div className="flex gap-2">
            {editingId === item.id ? (
              <button
                onClick={() => {
                  dispatch(editTask({ id: item.id, newText }));
                  setEditingId(null);
                }}
                className="bg-green-500 text-white px-2 py-1 rounded-md"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => {
                  setEditingId(item.id);
                  setNewText(item.input);
                }}
                className="bg-blue-500 text-white px-2 py-1 rounded-md"
              >
                Edit
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListTask;

// import { useSelector, useDispatch } from "react-redux";

// const ListTask = () => {
//   const userTodo = useSelector((state) => state.todo.userTodo);
//   const dispatch = useDispatch();

//   return (
//     <div>
//       {userTodo.map((item) => {
//         return (
//           <div
//             className="text-gray-300 border-b  flex justify-between pb-1"
//             key={item.id}
//           >
//             <div>
//               {" "}
//               <p>{item.input}</p>
//               <h2 className="font-semibold mt-1 text-black">
//                 {item.createdAt}
//               </h2>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default ListTask;
