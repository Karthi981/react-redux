import { createSlice } from "@reduxjs/toolkit";

const todosSlice = createSlice({
  name: "todos",
  initialState: { items: [] },
  reducers: {
    addTodo: (state, action) => {
      const text = action.payload.trim();
      if (!text) return;

      state.items.push({
        id: Date.now(),
        text,
        status: "unassigned"
      });
    },

    removeTodo: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    changeTodoStatus: (state, action) => {
      const { id, status } = action.payload;
      const todo = state.items.find((item) => item.id === id);
      if (todo) todo.status = status;
    }
  }
});

export const { addTodo, removeTodo, changeTodoStatus } = todosSlice.actions;
export default todosSlice.reducer;
