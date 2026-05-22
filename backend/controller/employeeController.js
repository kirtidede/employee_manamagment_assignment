const db = require('../config/db')

exports.getEmployees = (req,res)=>{

   const page = Math.max(parseInt(req.query.page,10) || 1,1)

   const limit = Math.min(Math.max(parseInt(req.query.limit,10) || 6,1),50)

   const offset = (page - 1) * limit

   const search = (req.query.search || '').trim()

   const searchTerm = `%${search}%`

   const whereSql = search

      ?

      'WHERE name LIKE ? OR email LIKE ? OR department LIKE ?'

      :

      ''

   const whereParams = search ? [searchTerm,searchTerm,searchTerm] : []

   const countSql = `
      SELECT COUNT(*) AS total
      FROM employees
      ${whereSql}
   `

   const dataSql = `
      SELECT *
      FROM employees
      ${whereSql}
      ORDER BY id DESC
      LIMIT ? OFFSET ?
   `

   db.query(

      countSql,

      whereParams,

      (err,countResult)=>{

         if(err){

            return res.status(500).json({message:'Unable to load employees'})
         }

         const total = countResult[0].total

         db.query(

            dataSql,

            [...whereParams,limit,offset],

            (dataErr,result)=>{

               if(dataErr){

                  return res.status(500).json({message:'Unable to load employees'})
               }

               res.json({

                  data:result,
                  pagination:{

                     total,
                     page,
                     limit,
                     totalPages:Math.ceil(total / limit) || 1
                  }
               })
            }
         )
      }
   )
}

exports.getSingleEmployee = (req,res)=>{

   const id = req.params.id

   db.query(

      'SELECT * FROM employees WHERE id=?',

      [id],

      (err,result)=>{

         if(err){

            return res.status(500).json({message:'Unable to load employee'})
         }

         res.json(result[0])
      }
   )
}

exports.addEmployee = (req,res)=>{

   const {

      name,
      email,
      department,
      salary

   } = req.body

   if(!name || !email || !department || !salary){

      return res.status(400).json({message:'All employee fields are required'})
   }

   if(Number(salary) <= 0){

      return res.status(400).json({message:'Salary must be greater than 0'})
   }

   const sql = `
      INSERT INTO employees
      (name,email,department,salary)
      VALUES(?,?,?,?)
   `

   db.query(

      sql,

      [name,email,department,salary],

      (err,result)=>{

         if(err){

            console.log(err)

            return res.status(500).json({message:'Employee add failed'})
         }

         res.json('Employee Added')
      }
   )
}
exports.updateEmployee = (req,res)=>{

   const id = req.params.id

   const {

      name,
      email,
      department,
      salary

   } = req.body

   if(!name || !email || !department || !salary){

      return res.status(400).json({message:'All employee fields are required'})
   }

   if(Number(salary) <= 0){

      return res.status(400).json({message:'Salary must be greater than 0'})
   }

   const sql = `
      UPDATE employees
      SET name=?,email=?,department=?,salary=?
      WHERE id=?
   `

   db.query(

      sql,

      [name,email,department,salary,id],

      (err,result)=>{

         if(err){

            console.log(err)

            return res.status(500).json({message:'Employee update failed'})
         }

         if(result.affectedRows === 0){

            return res.status(404).json({message:'Employee not found'})
         }

         res.json('Employee Updated')
      }
   )
}

exports.deleteEmployee = (req,res)=>{

   const id = req.params.id

   db.query(

      'DELETE FROM employees WHERE id=?',

      [id],

      (err,result)=>{

         if(err){

            console.log(err)

            return res.status(500).json({message:'Employee delete failed'})
         }

         if(result.affectedRows === 0){

            return res.status(404).json({message:'Employee not found'})
         }

         res.json('Employee Deleted')
      }
   )
}
