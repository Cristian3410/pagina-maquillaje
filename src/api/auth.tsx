
const API_URL = import.meta.env.VITE_API_URL

export const RegisternewUser = async (userData:any)=>{
    try{
        const response = await fetch(`${API_URL}/register`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify(userData)
        })
        const data = await response.json();
        if(!response.ok){
            return {
                success:false,
                errors:data.detalles || data || ["Ocurrio un error inesperado"]
            }
        }


        return{success:true, data}

    }catch(error){
     
       return {
        success:false,
        errors:["No se pudo conectar con el servidor. Inténtalo más tarde"]
       }
    }
}

export const LoginUserApi = async (userData:any)=>{
    try{
        const response = await fetch(`${API_URL}/login`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
             body:JSON.stringify(userData)

        })

        const data = await response.json();
        if(!response.ok){
            return{
                success:false,
                errors:data.detalles || data || ["ocurrio un error inesperado"]
            }
        }

        return{success:true,data}

    }catch(error){
    
        return{
            success:false,
            errors:["No se pudo conectar con el servidor. Inténtalo más tarde"]
        }
    }
} 