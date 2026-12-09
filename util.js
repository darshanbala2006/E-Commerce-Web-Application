const {validationResult}=require('express-validator');
exports.w=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
exports.ex=(status,message)=>Object.assign(new Error(message),{status});
exports.v=(req,res,next)=>{const e=validationResult(req);if(!e.isEmpty())return res.status(400).json({message:'Validation failed',errors:e.array().map(x=>({field:x.path,message:x.msg}))});next()};
