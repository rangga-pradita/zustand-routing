import { create } from "zustand";

export const useStoreTodo = create((set) => ({
    selectedUser: "All",
    todos: [
        {id: 1, title: "Belajar React", user: "Ardha", vote: 0},
        {id: 2, title: "Belajar Zustand", user: "Riffi", vote: 0},
        {id: 3, title: "Belajar Routing", user: "Ana", vote: 0}
    ],

    setUser: (user) => set({selectedUser: user}),

    upVote: (id) =>
        set((state) => ({
            todos: state.todos.map(todo =>
                todo.id === id 
                ? {...todo, vote: todo.vote + 1} 
                :todo
            )
        })),

    downVote: (id) =>
        set((state) => ({
            todos: state.todos.map(todo =>
                todo.id === id 
                ? {...todo, vote: todo.vote - 1} 
                :todo
            )
        }))
}));