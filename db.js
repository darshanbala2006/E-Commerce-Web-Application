const mongoose=require('mongoose');
module.exports=async()=>{try{await mongoose.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/shoppro');console.log('MongoDB connected')}catch(e){console.error('MongoDB connection failed:',e.message);process.exit(1)}};
