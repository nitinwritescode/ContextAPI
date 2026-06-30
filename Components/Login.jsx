import  { useContext ,useState} from "react";
import UserContext from "../UserContext/UserContext";



function Login() {


    const {setuser} = useContext(UserContext)

    const [username ,setusername] = useState('')
    const [password ,setpassword] = useState('')

    const HandleSubmit = (e) => {
        e.preventDefault()
        setuser({username,password})
    }

     


    return(

        <div>
            <h2>Login</h2>
            <input type="text" 
            value={username}
            onChange={(e) => setusername(e.target.value)}
            placeholder="Username"/>
            
            <input type="text"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
             placeholder="Password"/>
            <button onClick={HandleSubmit}>submit</button>
        </div>
    )
        

}

export default Login
        
    


