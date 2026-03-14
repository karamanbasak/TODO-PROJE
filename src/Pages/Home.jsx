import { useState } from "react"

export default function Home(){

const days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]

const [selectedDay,setSelectedDay]=useState("Mon")
const [input,setInput]=useState("")

// LOCAL STORAGE'DAN YÜKLE
const [todos,setTodos]=useState(()=>{
const saved=localStorage.getItem("todos")
return saved ? JSON.parse(saved) : []
})

const [editId,setEditId]=useState(null)
const [editText,setEditText]=useState("")

// LOCAL STORAGE'A KAYDET
function saveTodos(newTodos){
setTodos(newTodos)
localStorage.setItem("todos",JSON.stringify(newTodos))
}

function addTodo(){

if(!input.trim()) return

const newTodo={
id:Date.now(),
text:input,
day:selectedDay,
completed:false
}

const updated=[...todos,newTodo]

saveTodos(updated)

setInput("")
}

function deleteTodo(id){

const updated=todos.filter(todo=>todo.id!==id)

saveTodos(updated)

}

function toggleComplete(id){

const updated=todos.map(todo=>
todo.id===id
?{...todo,completed:!todo.completed}
:todo
)

saveTodos(updated)

}

function startEdit(todo){
setEditId(todo.id)
setEditText(todo.text)
}

function saveEdit(id){

const updated=todos.map(todo=>
todo.id===id
?{...todo,text:editText}
:todo
)

saveTodos(updated)

setEditId(null)

}

function moveUp(index){

if(index===0) return

const updated=[...dailyTodos]

;[updated[index-1],updated[index]]=[updated[index],updated[index-1]]

const others=todos.filter(t=>t.day!==selectedDay)

saveTodos([...others,...updated])

}

function moveDown(index){

if(index===dailyTodos.length-1) return

const updated=[...dailyTodos]

;[updated[index+1],updated[index]]=[updated[index],updated[index+1]]

const others=todos.filter(t=>t.day!==selectedDay)

saveTodos([...others,...updated])

}

function dayCount(day){
return todos.filter(todo=>todo.day===day).length
}

const dailyTodos=todos.filter(todo=>todo.day===selectedDay)

return(

<div className="min-h-screen bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500 flex justify-center items-start p-10">

<div className="w-full max-w-2xl bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-xl">

<h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
Weekly Planner
</h1>

<div className="grid grid-cols-7 gap-2 mb-6">

{days.map(day=>(

<button
key={day}
onClick={()=>setSelectedDay(day)}
className={`flex flex-col items-center p-2 rounded-lg text-sm transition ${
selectedDay===day
?"bg-indigo-500 text-white"
:"bg-gray-200 text-gray-700"
}`}
>

<span>{day}</span>

<span className="text-xs opacity-70">
{dayCount(day)}
</span>

</button>

))}

</div>

<div className="flex gap-2 mb-6">

<input
value={input}
onChange={(e)=>setInput(e.target.value)}
placeholder="Add new task..."
className="flex-1 p-3 rounded-lg border border-gray-300"
/>

<button
onClick={addTodo}
className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 rounded-lg text-xl font-bold"
>
+
</button>

</div>

<div className="space-y-3">

{dailyTodos.map((todo,index)=>(

<div
key={todo.id}
className="bg-white p-4 rounded-lg shadow flex items-center justify-between hover:scale-[1.03] transition"
>

<div className="flex items-center gap-3 flex-1">

<input
type="checkbox"
checked={todo.completed}
onChange={()=>toggleComplete(todo.id)}
/>

{editId===todo.id ? (

<input
value={editText}
onChange={(e)=>setEditText(e.target.value)}
className="border p-1 rounded w-full"
/>

):(

<span
className={`${
todo.completed
?"line-through text-gray-400"
:"text-gray-800"
}`}
>
{todo.text}
</span>

)}

</div>

<div className="flex gap-3 ml-3 text-lg">

{editId===todo.id ? (

<button onClick={()=>saveEdit(todo.id)}>✅</button>

):(

<button onClick={()=>startEdit(todo)}>✏️</button>

)}

<button onClick={()=>deleteTodo(todo.id)}>🗑️</button>

<button onClick={()=>moveUp(index)}>⬆️</button>

<button onClick={()=>moveDown(index)}>⬇️</button>

</div>

</div>

))}

{dailyTodos.length===0 && (

<p className="text-center text-gray-500 mt-6">
No tasks for this day
</p>

)}

</div>

</div>

</div>

)

}
