import style from "./todoitem.module.css";
export default function TodoItem({ item,todos,setTodos }) {
  function handleDelete(){
    console.log("Delete butto clicked")
    setTodos( todos.filter((todo) => todo !== item))
   
  }
  function handleClick(name){
    setTodos(todos.map((todo)=>
        todo.name===name? {...todo,done:!todo.done}:todo)
    )   
  }
  const className= item.done ? style.completed : ""
  return (
    <div className={style.item}>
      <div className={style.itemName}>
       <span className={className} onClick={()=>handleClick(item.name)}>
         {item.name}
       </span>
        <span>
          <button onClick={handleDelete}  className={style.deleteButton}>x</button>
        </span>
      </div>

      <hr className={style.line} />
    </div>
  );
}
