const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || 'employee_secret_key'

const verifyToken = (req,res,next)=>{

   const token = req.headers.authorization

   if(!token){

      return res.status(401).json({message:'No token'})
   }

   try{

      const verified = jwt.verify(

         token,

         JWT_SECRET
      )

      req.user = verified

      next()

   }catch(err){

      res.status(401).json({message:'Invalid token'})
   }
}

const authorizeRoles = (...allowedRoles)=>(req,res,next)=>{

   if(!req.user || !allowedRoles.includes(req.user.role)){

      return res.status(403).json({message:'Access denied'})
   }

   next()
}

module.exports = verifyToken

module.exports.authorizeRoles = authorizeRoles
