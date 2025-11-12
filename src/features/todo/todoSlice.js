import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    userTodo: [],
    filter: "all", //
  },
  reducers: {
    // add the new content to the userTodo state
    addTask: (state, action) => {
      state.userTodo.unshift({ ...action.payload, done: false });
    },
    toggleDone: (state, action) => {
      const task = state.userTodo.find((item) => item.id === action.payload);
      if (task) task.done = !task.done;
    },
    editTask: (state, action) => {
      const { id, newText } = action.payload;
      const task = state.userTodo.find((item) => item.id === id);
      if (task) task.input = newText;
    },
    setFilter: (state, action) => {
      state.filter = action.payload; // 'all', 'done', 'notDone'
    },
  },
});

export const { addTask, toggleDone, editTask, setFilter } = todoSlice.actions;
export default todoSlice.reducer;
