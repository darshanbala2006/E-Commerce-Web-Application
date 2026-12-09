module.exports=(err,req,res,next)=>{let s=err.status||500,m=err.message;
if(err.name==='CastError'){s=400;m='Invalid id'}if(err.code===11000){s=409;m='Already exists'}if(err.name==='ValidationError')s=400;
if(s===500){console.error(err);m='Server error'}res.status(s).json({message:m})};
