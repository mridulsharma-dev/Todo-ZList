import { useEffect } from "react"
import { useState } from "react"
import { Link,useNavigate } from "react-router-dom"

function NavBar() {

    const [login, setLogin] = useState(localStorage.getItem('login'))
    const navigate=useNavigate()
    function logout() {
        localStorage.removeItem('login')
        setLogin(null)
        setTimeout(() => {
             navigate("/login") 
        },0);
    }
    useEffect(() => {
        function handleStorage() {
            setLogin(localStorage.getItem('login'))
        }
        window.addEventListener('localStorage-change', handleStorage)
        return () => {
            window.removeEventListener('localStorage-change', handleStorage)
        }
    }, [])
    return (
        <nav className="flex justify-between bg-[#242424] py-[5px] px-[10px] text-[#fff]">
            < div className="font-medium text-xl">
                To do list
            </div>
            <ul className="flex gap-[24px] font-medium p- ">
                {
                    login ?
                        <>
                            <li className="hover:text-[#bfbcbc]"><Link to="/" className="px-2 py-1">List</Link></li>
                            <li className="hover:text-[#bfbcbc]"><Link to="/add" className="px-2 py-1">Add Task</Link></li>
                            <li className="hover:text-[#bfbcbc]"><Link to="/"
                                onClick={logout}
                                className="px-2 py-1">Log Out</Link></li>

                        </> : null
                }
            </ul>
        </nav>
    )
}

export default NavBar