import {useForm} from "react-hook-form";
import styles from "../Access/Access.module.css"
import { IoMdClose } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";

interface AccesPageProps{
    isOpen: boolean;
    onClose: () => void
}




function AccesPage({isOpen,onClose}:AccesPageProps){
    
    const [isRegister,setIsRegister] = useState(false);  
    const {register,handleSubmit,formState:{errors:loginErrors},reset} = useForm();
    const {signin,zodErrros,successMessage,signup} = useAuth() as any
    const navigate = useNavigate();


    const onSubmit =  (data:any) =>{
      if(isRegister){
        signin(data)
      }else{
         const loginData ={
            identificador:data.usuario,
            contraseña:data.contraseña
         }
         signup(loginData)
      }
    }
     
    const toggleMode = () => {
      setIsRegister(!isRegister);
      reset();
    }


    
    return(

    <div className={`${styles.overlay} ${isOpen ? styles.activeOverlay : ""}`}>
            <div className={styles.formPopup}>
                <div className={styles.iconClose} onClick={onClose}>
                    <IoMdClose />
                </div>
                <div className={styles.formBoxLogin}>
               
                    <img src="/images/LOGO GLAM REEBEL PNG.png" alt="Logo Empresa" className={styles.imgLogo} />
                    {zodErrros && zodErrros.length > 0 &&(
                    <div  style={{ backgroundColor: "#ffe6e6", color: "#d9534f", padding: "10px", borderRadius: "5px", marginBottom: "15px", fontSize: "14px" }}>
                      <ul style={{margin: 0, paddingLeft: "20px"}}>
                        {zodErrros.map((errorMsg:string, index:number)=>(
                            <li key={index}>
                                {errorMsg}
                            </li>
                        ))}
                      </ul>
                    </div>
                        
                    )}

                    {successMessage && (
                        <div  style={{ backgroundColor: "#e6ffed", color: "#28a745", padding: "10px", borderRadius: "5px", marginBottom: "15px", fontSize: "14px", textAlign: "center" }}>
                            {successMessage}
                        </div>
                    )}
                    <form onSubmit={handleSubmit(onSubmit)}>
                        {/* Campo de Correo solo si es Registro */}
                        {isRegister && (
                            <div className={styles.inputField}>
                                <input
                                    type="email"
                                    placeholder=""
                                    {...register("correo", {
                                        required: "El correo es obligatorio",
                                    })}
                                />
                                <label>Correo Electrónico</label>
                            </div>
                        )}

                        <div className={styles.inputField}>
                            <input
                                type="text"
                                placeholder=""
                                {...register("usuario", {
                                    required: isRegister ? "El usuario es obligatorio" : "El usuario o correo es obligatorio",
                                    pattern:  isRegister ? {
                                        value: /^[A-Za-z0-9]+$/,
                                        message: "Solo letras y números",
                                    }:undefined,
                                })}
                            />
                            <label>Usuario o Email</label>
                        </div>

                        <div className={styles.inputField}>
                            <input 
                                type="password"
                                placeholder=""
                                {...register("contraseña", {
                                    required: "La contraseña es obligatoria",
                                })}
                            />
                            <label>Contraseña</label>
                        </div>

                        <button className={styles.button}>
                            {isRegister ? "Registrarse" : "Iniciar sesión"}
                        </button>

                        {/* Enlaces de alternancia y recuperación */}
                        <div className={styles.switchTextContainer}>
                            {!isRegister && (
                                <a className={styles.forgotPassword}>¿Olvidaste tu contraseña?</a>
                            )}
                            <p className={styles.toggleText}>
                                {isRegister ? "¿Ya tienes una cuenta?" : "¿No tienes una cuenta?"}{" "}
                                <span onClick={toggleMode}>
                                    {isRegister ? "Inicia sesión" : "Regístrate aquí"}
                                </span>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>  
    
    )


}

export default AccesPage