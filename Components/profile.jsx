import React , {useContext } from "react"
import UserContext from "../UserContext/UserContext"



function Profile(){

    const{ user } = useContext(UserContext)

    

    if (!user)
         {return <div>Please Login first</div>}


        else
            return(
        <div>
            Hello, Welcome {user.username}
        </div>
            )
    

}

export default Profile