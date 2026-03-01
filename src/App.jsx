import "./App.css";
import Header from "./Header";
import Footer from "./Footer";
import { useState } from "react";
import Greeting from "./Greeting";

function App() {
  //P1. State: UI thay đổi dựa trên dữ liệu thì dữ liệu đó gọi là State
  // const [count, setCount] = useState(0);

  //P2. Eveent Handling: onClick, onChange, onSubmit
  // const handleClick = () => {
  //   setCount(count + 1);
  // };

  //P3.Props = Dữ liệu truyền từ Component

  //P4.  Render List
  // const fruits = ["Táo", "Cam", "Chuôi"];

  /*
  Todo App Requirement:
  - Input nhập task
  - Nút thêm task
  - Hiện thị danh sách Task
  - Mỗi Task có nút xoá
  */

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  let count = tasks.length;

  const handleAddTask = () => {
    if (task.trim === "" || tasks.includes(task)) return;

    setTasks([...tasks, task]);
    setTask("");
  };
  const enterKey = (e) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
  };
  console.log(tasks);
  return (
    // <div>
    //   <h1>Số hiện tại: {count}</h1>
    //   <button onClick={() => setCount(count + 1)}>Increase Number</button>
    //   <button onClick={() => setCount(count - 1)}>Decrease Number</button>
    //   <button onClick={handleClick}>tang</button>

    //   <Greeting name="Doanh" age="23" />
    //   <Greeting name="Dat" age="22" />

    // </div>
    // <ul>
    //   {fruits.map((fruit, index) => (
    //     <li key={index}>{fruit}</li>
    //   ))}
    // </ul>

    <div style={{ padding: "20px" }}>
      <h1>Todo App</h1>
      <input
        type="text"
        value={task}
        placeholder="Nhập công viêc...."
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={enterKey}
      />
      <button onClick={handleAddTask}>Add</button>
      <ul>
        {tasks.map((item, index) => {
          return <li key={index}>{item}</li>;
        })}
      </ul>
      <p>So luong task hien tai la: {count}</p>
    </div>
  );
}

export default App;
