import {useState} from 'react';
import { v4 as uuidv4 } from "uuid";

export default function TodoListItem () {
   let [todos, setTodos] = useState([{text: "sample todo task", id: uuidv4(), isDone: false}]);
   let [newTodo, setNewTodo] = useState('');

   let addNewTask = () =>{
      setTodos((prevTodos) => [...prevTodos, {text: newTodo, id: uuidv4(), isDone: false}]);
      setNewTodo('');
   };

   let updateTodoValue = (event) => {
      setNewTodo(event.target.value);
   };

   let deleteTodo = (id) => {
        setTodos((prevTodos) => prevTodos.filter((prevTodo) => prevTodo.id !== id));
    };

    let upperCaseAll = () => {
        setTodos((prevTodos) => prevTodos.map((prevTodo) => 
            ({...prevTodo, text: prevTodo.text.toUpperCase()})));
    };

    let markAsDone = (id) => {
        setTodos((prevTodos) => prevTodos.map((prevTodo) => {
            if(prevTodo.id === id){
                return {...prevTodo, isDone: true};
            } else {
                return prevTodo;
            }
        }));
    };

   return (
    <div>
        <h1>Todo List</h1>
        <input type="text" value={newTodo} onChange={updateTodoValue} />  
        <button onClick={addNewTask}>Add Task</button>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
                <span style={todo.isDone ? {textDecorationLine: "line-through"}: {}}>{todo.text}</span>
                &nbsp;&nbsp;&nbsp;
                <button onClick={() => deleteTodo(todo.id)}>Delete Task</button>
                <button onClick={() => markAsDone(todo.id)}>Mark As Done</button>
            </li>
          ))}
          <button onClick={upperCaseAll}>Uppercase All Tasks</button>
        </ul>
    </div>
   );
}