import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateTask() {
    // state
    const [task, setTask] = useState({Title:"",Description:""});
    const navigate = useNavigate();
    const { id } = useParams()

    // fetching data from API

    // we never call post,delete,put api within use effect only get api
    useEffect(() => {
        getTask(id)
    }, [])

    const getTask = async (id) => {
        let list = await fetch("http://localhost:4500/task/" + id,{
            credentials:'include'
        });
        list = await list.json();
        if (list.result) {
            setTask(list.result);
        }
    };

    const editTask=async()=>{
         let item= await fetch("http://localhost:4500/update/"+id,{
            method:'PUT',
            body:JSON.stringify(task),
            headers:{
                'Content-Type':'Application/JSON'
            },
            credentials:'include'
        });
        item= await item.json();
        if (item) {
            navigate('/')
            // we have called it because when we are deleting the task we have to refresh in order 
            // to see the result so after using this the task will also be deleted from UI and no need for refresh
        }
    }

    // UI
    return (
        <div className="max-w-[400px] my-[50px] mx-auto p-[30px] rounded-[10px] bg-[#fff] shadow-lg">
            <h1 className="text-3xl text-center font-semibold"> Edit Task</h1>

            <label className="font-medium block text-[#555] m-[8px]" htmlFor="">
                Title
            </label>

            <input
                value={task.Title}
                onChange={(event) => setTask({ ...task, Title: event.target.value })}
                className="border-black border-1 w-full mb-[15px] rounded-[6px] p-2 text-[12px]"
                type="text"
                name="Title"
                placeholder="enter the task"
            />

            <label className="font-medium block text-[#555] m-[8px]" htmlFor="">
                Description
            </label>

            <textarea 
            value={task.Description}
                rows="5"
                onChange={(event) => setTask({ ...task, Description: event.target.value })}
                className="border-black border-1 w-full mb-[15px] rounded-[6px] p-2 text-[12px]"
                name="Description"
                placeholder="enter the description"
            ></textarea>

            <button onClick={editTask} className="w-full p-2 bg-blue-500 text-[#fff] rounded-[6px] text-[16px] hover:bg-blue-800 border-2">
                Update
            </button>
        </div>
    )
}
