const db = require('../config/db')

const bcrypt = require('bcryptjs')

const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || 'employee_secret_key'

exports.register = async(req,res)=>{

   const {

      name,
      email,
      password,
      role

   } = req.body || {}

   if(!name || !email || !password){

      return res.status(400).json({message:'All fields are required'})
   }

   if(password.length < 6){

      return res.status(400).json({message:'Password must be at least 6 characters'})
   }

   const userRole = role === 'admin' ? 'admin' : 'employee'

   const hashedPassword = await bcrypt.hash(
      password,
      10
   )

   const sql = `
      INSERT INTO users(name,email,password,role)
      VALUES(?,?,?,?)
   `

   db.query(

      sql,

      [name,email,hashedPassword,userRole],

      (err,result)=>{

         if(err){

            if(err.code === 'ER_DUP_ENTRY'){

               return res.status(400).json({message:'Email already registered'})
            }

            return res.status(500).json({message:'Registration failed'})
         }

         res.json('User Registered')
      }
   )
}

exports.login = (req,res)=>{

   const {

      email,
      password

   } = req.body || {}

   if(!email || !password){

      return res.status(400).json({message:'Email and password are required'})
   }

   const sql = `
      SELECT * FROM users
      WHERE email=?
   `

   db.query(sql,[email],async(err,result)=>{

      if(err){

         return res.status(500).json({message:'Login failed'})
      }

      if(result.length === 0){

         return res.status(400).json({message:'User not found'})
      }

      const user = result[0]

      const match = await bcrypt.compare(

         password,

         user.password
      )

      if(!match){

         return res.status(400).json({message:'Wrong password'})
      }

      const token = jwt.sign(

         {
            id:user.id,
            name:user.name,
            role:user.role || 'employee'
         },

         JWT_SECRET
      )

      res.json({

         token,
         user:{

            id:user.id,
            name:user.name,
            email:user.email,
            role:user.role || 'employee'
         }
      })

   })
}
