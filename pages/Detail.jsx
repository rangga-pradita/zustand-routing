import { Link, useParams } from "react-router-dom"
import { useStoreTodo } from "../store/useStoreTodo";

export default function Detail(){
    const {id} = useParams();

    const todo = useStoreTodo(
        (state) => state.todos.find(t => t.id === Number(id))
    );

    if(!todo) return <p>Todo tidak ditemukan</p>

    return(
        <div>
            <h2>Detail Todo</h2>
            <p>Judul: {todo.title}</p>
            <p>User: {todo.user}</p>
            <p>Vote: {todo.vote}</p>

            <Link to="/">Kembali</Link>
        </div>
    );
}