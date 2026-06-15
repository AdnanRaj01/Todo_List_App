// import {useState} from 'react'
// import { v4 as uuidv4 } from "uuid";

// export default function TodoList() {
//     let [todos, setTodos] = useState([{text: "sample todo task", id: uuidv4()}]);
//     let [newTodo, setNewTodo] = useState('');

//     let addNewTask = () =>{
//       setTodos((prevTodos) => [...prevTodos, {text: newTodo, id: uuidv4()}]);
//         setNewTodo('');
//     };

//     let updateTodoValue = (event) => {
//       setNewTodo(event.target.value);
//     };

//     let deleteTodo = (id) => {
//        setTodos((prevTodos) => prevTodos.filter((prevTodo) => prevTodo.id !== id))
//     }

//     let upperCaseAll = () => {
//         setTodos((prevTodos) => prevTodos.map((prevTodo) => 
//             ({...prevTodo, text: prevTodo.text.toUpperCase()})));
//     };

//     let upperCaseOne = (id) => {
//         setTodos((prevTodos) => prevTodos.map((prevTodo) => {
//             if(prevTodo.id == id){
//                 return {...prevTodo, text: prevTodo.text.toUpperCase()};
//             } else {
//                 return prevTodo;
//             }
//         }));
//     };

//     return (
//       <div>
//         <h1>Todo List</h1>
//         <input type="text" value={newTodo} onChange={updateTodoValue} />
//         <button onClick={addNewTask}>Add Task</button>
//         <ul>
//           {todos.map((todo) => (
//             <li key={todo.id}>
//                 <span>{todo.text}</span>
//                 &nbsp;&nbsp;&nbsp;
//                 <button onClick={() => deleteTodo(todo.id)}>Delete</button>
//                 <button onClick={() => upperCaseOne(todo.id)}>upperCase One</button>
//             </li>
//           ))}
//         </ul>
//         <button onClick={upperCaseAll}>Uppercase All Tasks</button>
//       </div>
//     );
//   }