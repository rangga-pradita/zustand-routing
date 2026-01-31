import { Link } from "react-router-dom";
import { useStoreTodo } from "../store/useStoreTodo";

export default function Home(){
    const {todos, selectedUser, setUser, upVote, downVote} = 
    useStoreTodo();

    const filteredTodos = 
    selectedUser === "All"
    ? todos
    : todos.filter(todo => todo.user === selectedUser);

    return(
        <div>
            <h2>Todo List</h2>

            <select 
            value={selectedUser}
            onChange={(e) => setUser(e.target.value)}>
                <option value="All">All</option>
                <option value="Ardha">Ardha</option>
                <option value="Riffi">Riffi</option>
                <option value="Ana">Ana</option>
            </select>

            <ul>
                {filteredTodos.map(todo => (
                    <li key={todo.id}>
                        <Link to={`/detail/${todo.id}`}>{todo.title}</Link>
                        <br/>
                        Vote: {todo.vote}
                        <button onClick={() => upVote(todo.id)}>+</button>
                        <button onClick={() => downVote(todo.id)}>-</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}