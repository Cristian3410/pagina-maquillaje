import {createContext,useContext,useState,useEffect} from "react";
import {RegisternewUser,LoginUserApi} from "../api/auth"

export const AuthContext =  createContext<any>(null);

export const useAuth = () => {
    const context = useContext(AuthContext)
    if(!context){
        throw new Error("useAuth tiene que estar dentro del provider")
    }
    return context
}




export const AuthProvider = ({children}:{childen:any})=>{
const [successMessage,setSuccessMessage] = useState<string | null >(null);
const [isAutenticated,setIsAtenticated] = useState(null);   
const [zodErrros,setZodErrors] = useState<string[]>([]);
const [loading,setLoading] = useState(false);
const [user,setUser] = useState(null)

const signin = async(RegisterNewUser) =>{
    try{
        
        console.log(RegisterNewUser)
        setLoading(true)
        setZodErrors([])
        setSuccessMessage(null)
        const res = await RegisternewUser(RegisterNewUser)
        if(!res.success){
           setZodErrors(Array.isArray(res.errors) ? res.errors:[res.errors])
           setIsAtenticated(false);
           setUser(null)
           return;
        }
        
        setSuccessMessage(res.data.message  || "Usuario registrado con exito")
        setUser(res.data)
        setIsAtenticated(true);
        setZodErrors([]);

    }catch(error){
     setZodErrors(["Ocurrió un error inesperado en el cliente"])
     setIsAtenticated(false)
      setUser(null)
    }finally{
      setLoading(false)
    }
}

const signup = async (LoginNewUser) => {
try{

console.log(LoginNewUser)
setLoading(true)
setZodErrors([])
setSuccessMessage(null)
const res = await LoginUserApi(LoginNewUser)
if(!res.success){
    setZodErrors(Array.isArray(res.errors) ? res.errors:[res.errors])
    setIsAtenticated(false);
    setUser(null);
    return
}
setSuccessMessage(res.data.message  || "usuario registrado con exito")
setUser(res.data)
setIsAtenticated(true)
setZodErrors([])

}catch(error){
    setZodErrors(["Ocurrió un error inesperado en el cliente"])
    setIsAtenticated(false)
    setUser(null)
}
}





useEffect(()=>{
    if(zodErrros.length > 0){
        const timer = setTimeout(() => {
             setZodErrors([]) 
        }, 5000);
        return () => clearTimeout(timer)
    }
},[zodErrros])



useEffect(()=>{
    if(successMessage){
        const timer = setTimeout(()=>{
            setSuccessMessage(null)
        }, 7000);
        return () => clearTimeout(timer);
    }
},[successMessage])


return(
    <AuthContext.Provider value={{
     signin,
     zodErrros,
     successMessage,
     signup
    }}
    >
    {children}
 
    </AuthContext.Provider>
)}
