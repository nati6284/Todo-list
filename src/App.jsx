import { useState } from "react";
import "./App.css";
import Todo from "./Component/Todo";
import Header from "./Component/Header";

function App() {

  return (
    <div className="App">
      <Header />
       <Todo />
    </div>
  );
}

export default App;
