const express = require('express')

const router = express.Router()

const verifyToken = require('../middleware/authMiddleware')

const {

   authorizeRoles

} = require('../middleware/authMiddleware')

const {

   getEmployees,
   getSingleEmployee,
   addEmployee,
   updateEmployee,
   deleteEmployee

} = require('../controller/employeeController')

router.get('/',verifyToken,getEmployees)

router.get('/:id',verifyToken,getSingleEmployee)

router.post('/',verifyToken,authorizeRoles('admin'),addEmployee)

router.put('/:id',verifyToken,authorizeRoles('admin'),updateEmployee)

router.delete('/:id',verifyToken,authorizeRoles('admin'),deleteEmployee)

module.exports = router
