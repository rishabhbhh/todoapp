import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  todos: [],
  deletedTodo: null,
};

const todoSlice = createSlice({
  name: 'todo',
  initialState,

  reducers: {
    setTodos: (state, action) => {
      state.todos = action.payload;
    },

    addTodo: (state, action) => {
      state.todos.unshift(action.payload);
    },

    deleteTodo: (state, action) => {
      const todo = state.todos.find(
        item => item.id === action.payload,
      );

      state.deletedTodo = todo;

      state.todos = state.todos.filter(
        item => item.id !== action.payload,
      );
    },

    undoDelete: state => {
      if (state.deletedTodo) {
        state.todos.unshift(
          state.deletedTodo,
        );

        state.deletedTodo = null;
      }
    },

    toggleTodo: (state, action) => {
      const todo = state.todos.find(
        item => item.id === action.payload,
      );

      if (todo) {
        todo.completed = !todo.completed;
      }
    },

    editTodo: (state, action) => {
      const { id, title } =
        action.payload;

      const todo = state.todos.find(
        item => item.id === id,
      );

      if (todo) {
        todo.title = title;
      }
    },
  },
});

export const {
  setTodos,
  addTodo,
  deleteTodo,
  undoDelete,
  toggleTodo,
  editTodo,
} = todoSlice.actions;

export default todoSlice.reducer;