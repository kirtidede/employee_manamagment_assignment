import { useState } from 'react'

import axios from 'axios'

import { useNavigate , Link } from 'react-router-dom'

function Register(){

   const navigate = useNavigate()

   const [error,setError] = useState('')

   const [formData,setFormData] = useState({

      name:'',
      email:'',
      password:'',
      role:'employee'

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

      if(!formData.name.trim() || !formData.email.trim() || !formData.password.trim()){

         setError('All fields are required')

         return
      }

      if(formData.password.length < 6){

         setError('Password must be at least 6 characters')

         return
      }

      try{

         await axios.post(

            'http://localhost:5000/api/auth/register',

            formData
         )

         alert('User Registered')

         navigate('/')

      }catch(err){

         console.log(err)

         setError(err.response?.data?.message || 'Registration failed')
      }
   }

 return(

   <div className="auth-container">

      <div className="auth-box">

         <h2>Create Account</h2>

         <form onSubmit={handleSubmit}>

            {

               error

               &&

               <p className="error-message">{error}</p>
            }

            <input
               type="text"
               name="name"
               placeholder="Enter Name"
               value={formData.name}
               onChange={handleChange}
            />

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

            <select
               name="role"
               value={formData.role}
               onChange={handleChange}
            >

               <option value="employee">Employee</option>

               <option value="admin">Admin</option>

            </select>

            <button>

               Register

            </button>

         </form>

         <p>

            Already have account?

            <Link to="/">

               Login
            </Link>

         </p>

      </div>

   </div>
)
}

export default Register
