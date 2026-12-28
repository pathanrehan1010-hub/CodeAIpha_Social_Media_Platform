const mongoose=require("mongoose");
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:60},email:{type:String,required:true,unique:true,lowercase:true,trim:true},password:{type:String,required:true,select:false},bio:{type:String,default:"",maxlength:180},avatar:{type:String,default:""},followers:[{type:mongoose.Schema.Types.ObjectId,ref:"User"}],following:[{type:mongoose.Schema.Types.ObjectId,ref:"User"}]},{timestamps:true});
module.exports=mongoose.model("User",schema);
