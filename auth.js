const jwt=require('jsonwebtoken'),{User}=require('../models'),{ex,w}=require('./util');
exports.protect=w(async(req,res,next)=>{const h=req.headers.authorization||'';if(!h.startsWith('Bearer '))throw ex(401,'Not authenticated');
let d;try{d=jwt.verify(h.slice(7),process.env.JWT_SECRET)}catch(e){throw ex(401,'Invalid or expired token')}
const u=await User.findById(d.id);if(!u||u.blocked)throw ex(401,'Account unavailable');req.user={id:u.id,role:u.role,name:u.name};next()});
exports.adminOnly=(req,res,next)=>req.user&&req.user.role==='admin'?next():res.status(403).json({message:'Admin access required'});
