const mysql = require('mysql2')

const connection = mysql.createConnection({

   host:'localhost',

   user:'root',

   password:'',

   database:'company_db'

})

connection.connect((err)=>{

   if(err){

      console.log(err)

   }else{

      console.log('Database Connected')

      connection.query(

         `
            ALTER TABLE users
            ADD COLUMN role ENUM('admin','employee') DEFAULT 'employee'
         `,

         (alterErr)=>{

            if(alterErr && alterErr.code !== 'ER_DUP_FIELDNAME'){

               console.log(alterErr)
            }
         }
      )
   }

})

module.exports = connection
