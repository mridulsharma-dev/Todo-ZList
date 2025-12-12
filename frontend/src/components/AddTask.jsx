import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

export default function AddTask() {
    // state
    const [task, setTask] = useState();
    const navigate=useNavigate();
    // fetching data from API

    // we never call post,delete,put api within use effect only get api
    const handleaddtask = async () => {
        console.log(task)
        let url = "http://localhost:4500/add-task";
        let result = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(task),
            credentials:'include'
        });
        result = await result.json();
        if (result.success) {
            console.log("new task added");
            navigate('/')
        }else{
            alert("try after sometime")
        }
    }

    // UI
    return (
        <div className="max-w-[400px] my-[50px] mx-auto p-[30px] rounded-[10px] bg-[#fff] shadow-lg">
            <h1 className="text-3xl text-center font-semibold"> Add New Task</h1>
            <label className="font-medium block text-[#555] m-[8px]" htmlFor="">Title</label>
            <input onChange={(event) => setTask({ ...task, Title: event.target.value })}
                className="border-black border-1 w-full mb-[15px] rounded-[6px] p-2 text-[12px]"
                type="text" name="Title" placeholder="enter the task" />
            <label className="font-medium block text-[#555] m-[8px]" htmlFor="">Description</label>
            <textarea rows="5" onChange={(event) => setTask({ ...task, Description: event.target.value })}
                className="border-black border-1 w-full mb-[15px] rounded-[6px]   p-2 text-[12px]"
                name="Description" placeholder="enter the description"></textarea>
            <button onClick={handleaddtask}
                className="w-full p-2 bg-blue-500 text-[#fff] rounded-[6px] text-[16px] hover:bg-blue-800 border-2">
                Add Task</button>
        </div>

    )
}