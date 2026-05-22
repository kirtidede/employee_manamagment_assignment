import { useState } from 'react'

import axios from 'axios'

import {

   useNavigate,
   Link

} from 'react-router-dom'

function Login(){

   const navigate = useNavigate()

   const [error,setError] = useState('')

   const [formData,setFormData] = useState({

      email:'',
      password:''

   })

   const handleChange = (e)=>{

      setFormData({

         ...formData,

         [e.target.name]:e.target.value

      })
   }

   const handleSubmit = async(e)=>{

      e.preventDefault()

      setError('')

      if(!formData.email.trim() || !formData.password.trim()){

         setError('Email and password are required')

         return
      }

      try{

         const res = await axios.post(

            'http://localhost:5000/api/auth/login',

            formData
         )

         localStorage.setItem(

            'token',

            res.data.token
         )

         localStorage.setItem(

            'role',

            res.data.user?.role || 'employee'
         )

         localStorage.setItem(

            'user',

            JSON.stringify(res.data.user || {})
         )

         navigate('/dashboard')

      }catch(err){

         console.log(err)

         setError(err.response?.data?.message || 'Invalid login details')
      }
   }

  return(

   <div className="auth-container">

      <div className="auth-box">

         <h2>Employee Login</h2>

         <form onSubmit={handleSubmit}>

            {

               error

               &&

               <p className="error-message">{error}</p>
            }

            <input
               type="email"
               name="email"
               placeholder="Enter Email"
               value={formData.email}
               onChange={handleChange}
            />

            <input
               type="password"
               name="password"
               placeholder="Enter Password"
               value={formData.password}
               onChange={handleChange}
            />

            <button>

               Login

            </button>

         </form>

         <p>

            Don't have account?

            <Link to="/register">

               Register
            </Link>

         </p>

      </div>

   </div>
)
}

export default Login
