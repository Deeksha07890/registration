import {userState} from 'react';
function todo{
    const [todos,setTodos]=userState([]);
    const [input,setInput]=userState('');
    const addtodo=()=>{
        if(input.trim()){
            setTodos([...todos,input]);
            setInput('');
        }

    }
 return (
    <div>
      <h1>Todo App</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
