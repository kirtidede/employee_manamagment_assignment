import { useCallback , useEffect , useState } from 'react'

import axios from 'axios'

import { useNavigate } from 'react-router-dom'

function Dashboard(){

   const navigate = useNavigate()

   const token = localStorage.getItem('token')

   const role = localStorage.getItem('role') || 'employee'

   const isAdmin = role === 'admin'

   const [employees,setEmployees] = useState([])

   const [search,setSearch] = useState('')

   const [page,setPage] = useState(1)

   const [pagination,setPagination] = useState({

      total:0,
      page:1,
      limit:6,
      totalPages:1
   })

   const [error,setError] = useState('')

   const [success,setSuccess] = useState('')

   const [editingId,setEditingId] = useState(null)

   const [formData,setFormData] = useState({

      name:'',
      email:'',
      department:'',
      salary:''

   })

   const handleChange = (e)=>{

      setFormData({

         ...formData,

         [e.target.name]:e.target.value
      })
   }

   const getEmployees = useCallback(async()=>{

      try{

         const res = await axios.get(

            'http://localhost:5000/api/employees',

            {

               headers:{

                  authorization:token
               },

               params:{

                  page,
                  limit:pagination.limit,
                  search
               }
            }
         )

         if(Array.isArray(res.data)){

            setEmployees(res.data)

         }else{

            setEmployees(res.data.data || [])

            setPagination(res.data.pagination || {

               total:0,
               page:1,
               limit:6,
               totalPages:1
            })
         }

      }catch(err){

         console.log(err)

         setError(err.response?.data?.message || 'Unable to load employees')
      }
   },[token,page,pagination.limit,search])

   useEffect(()=>{

      setPage(1)

   },[search])

   useEffect(()=>{

      if(!token){

         navigate('/')
      }

      if(token){

         getEmployees()
      }

   },[token,navigate,getEmployees])

   const handleSubmit = async(e)=>{

      e.preventDefault()

      setError('')

      setSuccess('')

      if(!isAdmin){

         setError('Only admins can manage employees')

         return
      }

      if(!formData.name.trim() || !formData.email.trim() || !formData.department.trim() || !formData.salary){

         setError('Please fill all employee details')

         return
      }

      if(Number(formData.salary) <= 0){

         setError('Salary must be greater than 0')

         return
      }

      try{

         if(editingId){

            await axios.put(

               `http://localhost:5000/api/employees/${editingId}`,

               formData,

               {

                  headers:{

                     authorization:token
                  }
               }
            )

         }else{

            await axios.post(

               'http://localhost:5000/api/employees',

               formData,

               {

                  headers:{

                     authorization:token
                  }
               }
            )
         }

         setFormData({

            name:'',
            email:'',
            department:'',
            salary:''
         })

         setEditingId(null)

         setSuccess(editingId ? 'Employee updated successfully' : 'Employee added successfully')

         getEmployees()

      }catch(err){

         console.log(err)

         setError(err.response?.data?.message || 'Employee save failed')
      }
   }

   const editEmployee = (emp)=>{

      if(!isAdmin){

         return
      }

      setEditingId(emp.id)

      setFormData({

         name:emp.name,
         email:emp.email,
         department:emp.department,
         salary:emp.salary
      })
   }

   const deleteEmployee = async(id)=>{

      if(!isAdmin){

         setError('Only admins can delete employees')

         return
      }

      const confirmDelete = window.confirm('Are you sure you want to delete this employee?')

      if(!confirmDelete){

         return
      }

      setError('')

      setSuccess('')

      try{

         await axios.delete(

            `http://localhost:5000/api/employees/${id}`,

            {

               headers:{

                  authorization:token
               }
            }
         )

         getEmployees()

         setSuccess('Employee deleted successfully')

      }catch(err){

         console.log(err)

         setError(err.response?.data?.message || 'Employee delete failed')
      }
   }

   const logout = ()=>{

      localStorage.removeItem('token')

      localStorage.removeItem('role')

      localStorage.removeItem('user')

      navigate('/')
   }

   return(

      <div className="dashboard">

         <div className="navbar">

            <h2>

               Employee Management System

            </h2>

            <button
               className="logout-btn"
               onClick={logout}
            >
               Logout
            </button>

         </div>

         {

            isAdmin

            ?

            <div className="form-container">

            <h3>

               {

                  editingId

                  ?

                  'Update Employee'

                  :

                  'Add Employee'
               }

            </h3>

            <form onSubmit={handleSubmit}>

               {

                  error

                  &&

                  <p className="error-message">{error}</p>
               }

               {

                  success

                  &&

                  <p className="success-message">{success}</p>
               }

               <div className="form-grid">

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
                     type="text"
                     name="department"
                     placeholder="Enter Department"
                     value={formData.department}
                     onChange={handleChange}
                  />

                  <input
                     type="number"
                     name="salary"
                     placeholder="Enter Salary"
                     value={formData.salary}
                     onChange={handleChange}
                  />

               </div>

               <button className="submit-btn">

                  {

                     editingId

                     ?

                     'Update Employee'

                     :

                     'Add Employee'
                  }

               </button>

               {

                  editingId

                  &&

                  <button
                     type="button"
                     className="cancel-btn"
                     onClick={()=>{

                        setEditingId(null)

                        setFormData({

                           name:'',
                           email:'',
                           department:'',
                           salary:''
                        })
                     }}
                  >
                     Cancel
                  </button>
               }

            </form>

            </div>

            :

            <div className="form-container readonly-panel">

               <h3>Employee Directory</h3>

               <p>You have view-only access.</p>

            </div>
         }

         <div className="list-toolbar">

            <input
               type="search"
               placeholder="Search by name, email, or department"
               value={search}
               onChange={(e)=>setSearch(e.target.value)}
            />

            <span>

               {pagination.total} employee{pagination.total === 1 ? '' : 's'}

            </span>

         </div>

         <div className="employee-list">

            {

               Array.isArray(employees)

               &&

               employees.length > 0

               ?

               employees.map((emp)=>(

                  <div
                     className="employee-card"
                     key={emp.id}
                  >

                     <h3>{emp.name}</h3>

                     <p>

                        <strong>Email:</strong>

                        {emp.email}
                     </p>

                     <p>

                        <strong>Department:</strong>

                        {emp.department}
                     </p>

                     <p>

                        <strong>Salary:</strong>

                        Rs. {emp.salary}
                     </p>

                     {

                        isAdmin

                        &&

                        <div className="card-buttons">

                        <button
                           className="edit-btn"
                           onClick={()=>editEmployee(emp)}
                        >
                           Update
                        </button>

                        <button
                           className="delete-btn"
                           onClick={()=>deleteEmployee(emp.id)}
                        >
                           Delete
                        </button>

                        </div>
                     }

                  </div>
               ))

               :

               <p className="empty-message">No employees found</p>
            }

         </div>

         <div className="pagination">

            <button
               type="button"
               disabled={page <= 1}
               onClick={()=>setPage((currentPage)=>Math.max(currentPage - 1,1))}
            >
               Previous
            </button>

            <span>

               Page {pagination.page} of {pagination.totalPages}

            </span>

            <button
               type="button"
               disabled={page >= pagination.totalPages}
               onClick={()=>setPage((currentPage)=>Math.min(currentPage + 1,pagination.totalPages))}
            >
               Next
            </button>

         </div>

      </div>
   )
}

export default Dashboard
