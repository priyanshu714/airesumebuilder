const express=require("express");
const { create, getStudent, getStudentsbyID, updateStudent, deleteStudent } = require("../controllers/studentContoller");

const router= express.Router();

router.post("/",create)
router.get("/",getStudent)
router.get("/:id",getStudentsbyID)
router.put("/:id",updateStudent)
router.delete("/:id",deleteStudent)

module.exports=router;