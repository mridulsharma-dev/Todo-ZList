import {Fragment, useEffect, useState} from "react";
import { useNavigate,Link } from "react-router-dom";

export default function List() {

    const [taskData, setTaskData] = useState();
    const [selectedTask,setSelectedTask]=useState([]);
    const Navigate=useNavigate();

    useEffect(() => {
        getListData();
    }, []);

    const getListData = async () => {
        let list = await fetch("http://localhost:4500/tasks",{
            credentials:'include'
        });
        list = await list.json();
        if (list.success) {
            setTaskData(list.result);
        }
    };

    const deleteTask = async (id) => {
        let item= await fetch("http://localhost:4500/delete/"+id,{
            method:'Delete',
            credentials:'include'
        });
        item= await item.json();
        if (item.success) {
            getListData();
            // we have called it because when we are deleting the task we have to refresh in order 
            // to see the result so after using this the task will also be deleted from UI and no need for refresh
        }
    };
  
    const selectAll=(event)=>{
        if(event.target.checked){
            let items=taskData.map((item)=>item._id)
            setSelectedTask(items)
            
            }else{
                setSelectedTask([])
            }

        
    }
    const selectSingleItem=(id)=>{
        console.log(id);
        if(selectedTask.includes(id)){
            let items=selectedTask.filter((item)=>item != id)
            setSelectedTask(items)
        }else{
            setSelectedTask([id,...selectedTask])
        }
    }

const deleteMultiple=async()=>{
     let item= await fetch("http://localhost:4500/delete-multiple/",{
            method:'Delete',
            body:JSON.stringify(selectedTask),
            headers:{
                'Content-Type':'Application/Json'
            },
            credentials:'include'

        });
        item= await item.json();

        if (item.success) {
            getListData();
            // we have called it because when we are deleting the task we have to refresh in order 
            // to see the result so after using this the task will also be deleted from UI and no need for refresh
        }

}

    return (
        <div className="max-w-3xl mx-auto my-10 p-6 bg-white shadow-lg rounded-xl">

            <h1 className="text-3xl font-semibold mb-6 text-center">Task List</h1>

            <button onClick={deleteMultiple} className=" p-1 bg-red-500 text-[#fff] rounded-[6px] text-[12px] hover:bg-red-600 border-2"> Delete</button>

            <ul className="grid grid-cols-[40px_50px_1fr_2fr_130px] list-none">

                {/* Header Row */}
                <li className="font-bold bg-gray-200 text-black p-3 border border-gray-300">
                    <input type="checkbox" onChange={selectAll}/>
                </li>

                <li className="font-bold bg-gray-200 text-black p-3 border border-gray-300">S.no</li>
                <li className="font-bold bg-gray-200 text-black p-3 border border-gray-300">Title</li>
                <li className="font-bold bg-gray-200 text-black p-3 border border-gray-300">Description</li>
                <li className="font-bold bg-gray-200 text-black p-3 border border-gray-300">Action</li>
              


                {/* Data Rows */}
                {taskData && taskData.map((item, index) => (
                    <Fragment key={item._id}>
                        <li className="p-3 border border-gray-300"><input type="checkbox" onChange={()=>selectSingleItem(item._id)}checked={selectedTask.includes(item._id)}></input></li>
                        <li className="p-3 border border-gray-300">{index + 1 + ")"}</li>
                        {/* we know index starts from 0 and we want 1 that's why index+1 and +")" wil it make= 1) */}
                        <li className="p-3 border border-gray-300">{item.Title}</li>
                        <li className="p-3 border border-gray-300">{item.Description}</li>
                        <li className="p-3 border border-gray-300 flex "><button onClick={()=>deleteTask(item._id)} 
                        className="w-full p-1 bg-red-500 text-[#fff] rounded-[6px] text-[12px] hover:bg-red-600 border-2">Delete</button>
                        <Link to={"/update/"+item._id}  className="w-full p-1 bg-green-500 text-[#fff] rounded-[6px] text-[12px] hover:bg-green-600 border-2">Update</Link>
                      </li>
                    </Fragment>
                ))}
            </ul>
        </div>
    );
}
