const Student= require("../models/schema")



exports.create=async(req,res)=>{
    try{
       
        const product= await Student.create(req.body)
        return res.status(201).json({message:"Created successfully",product})
    }
    catch(err){
        return res.status(500).json(err)
    }
}

exports.getStudent=async(req,res)=>{
    try{
        const product= await Student.find()
        return res.status(200).json({message:"These are your disgusting students",product})
    } 
    catch(err){
        return res.status(500).json(err)
    }
}

exports.getStudentsbyID=async(req,res)=>{
    try{
        const student= await Student.findById(req.params.id)
        return res.status(200).json({message:"Here is your StudentID",student})
    } 
    catch(err){
        return res.status(500).json(err)
    }
}

exports.updateStudent= async(req,res)=>{
    try{
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        return res.status(200).json({message:"Student updated Successfully"},student);
    }
    catch(err){
        return res.status(500).json(err)
    }
}

exports.deleteStudent=async(req,res)=>{
    try{
        const student= await Student.findByIdAndDelete(req.params.id)
        return res.status(200).json({message:"Student Deleted Successfully"})
    }
    catch(err){
        return res.status(500).json(err)
    }
}