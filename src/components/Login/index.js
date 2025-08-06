import React, { useState } from 'react'

const Login = () => {
    const [form, setForm] = useState({
        username: '',
        password: '',
    })
    const USERNAME = 'usermovie' // PARA DATOS CONSTANTES, SE PUEDE USAR IMPORTADO DESDE OTRO ARCHIVO SIEMPRE QUE SEA REQUERIDO
    const PASSWORD = 'movie'

    const handleSubmit = (event) => {
        event.preventDefault()
        const {username, password} = form 

        if (username === USERNAME && password === PASSWORD) {
            alert('Login Successful')
        } else {
            alert ('Invalid username or password')
        }
    }

    const handleInputChange = (event) => {
        // PASA EL EVENTO DE REACT A LA FUNCIÓN Y LO ACTUALIZA POR "name" al "value" ACTUAL
        setForm(prev => ({...prev, [event.target.name]: event.target.value})) // "prev" ESTADO ANTERIOR
    }
    return (
        <section>
            <h1>Login MovieApp</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Usuario</label>
                    <input // ESTRUCTURADA SUGERIDA PARA ATRIBUTOS ↓↓
                        type="text" 
                        name='username' // POR ESO SE ESCRIBE "username" o "password"...
                        value={form.username} // PARA ACTUALIZAR LUEGO SU VALOR ("value") DESDE LA FUNCIÓN "handleInputChange()" ↑↑
                        onChange={(event) => handleInputChange(event)} 
                    />
                </div>
                <div>
                    <label>Clave</label>
                    <input 
                        type="password" 
                        name="password"
                        value={form.password} 
                        onChange={(event) => handleInputChange(event)}
                    />
                </div>
                <button type='submit'>Login</button>
            </form>
        </section>
    )
}
export default Login
// ver DEBUGGER extensión para COMPONENTS en DOM 
// INMUTABILIDAD es hacer copias ya con los cambios necesarios de un objeto o array, no modificarlos directamente 