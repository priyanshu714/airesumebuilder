const mongoose= require("mongoose")

const connectDB= async()=>{
    try{
        await mongoose.connect(process.env.URI);
        console.log("MongoDB connected Successfully")
    }
    catch(error){
        console.log("Connection failed",error);
    }
}

module.exports=connectDB