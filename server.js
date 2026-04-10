const express  = require('express');
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const cors     = require('cors');
const path     = require('path');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// ═══════════════════════════════════════
//  DATABASE CONNECTION
// ═══════════════════════════════════════
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hirehub';

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB connected successfully');
    return true;
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    return false;
  }
};

// ═══════════════════════════════════════
//  SCHEMAS
// ═══════════════════════════════════════
const userSchema = new mongoose.Schema({
  name:String,
  email:{type:String,required:true,unique:true},
  password:{type:String,required:true},
  role:{type:String,enum:['seeker','employer','admin'],default:'seeker'},
  skills:String,
  location:String,
  resumeName:String,
  company:String,
  industry:String,
  companySize:String,
  companyLocation:String,
  website:String,
  companyDesc:String,
  createdAt:{type:Date,default:Date.now}
});

const jobSchema = new mongoose.Schema({
  title:String,
  description:String,
  location:String,
  salary:String,
  skills:String,
  jobType:String,
  experience:String,
  deadline:String,
  openings:String,
  workMode:String,
  postedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
  company:String,
  createdAt:{type:Date,default:Date.now}
});

const appSchema = new mongoose.Schema({
  jobId:{type:mongoose.Schema.Types.ObjectId,ref:'Job',required:true},
  seekerId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
  coverLetter:String,
  status:{type:String,default:'pending'},
  appliedAt:{type:Date,default:Date.now}
});

const User = mongoose.model('User', userSchema);
const Job  = mongoose.model('Job', jobSchema);
const App  = mongoose.model('Application', appSchema);

// Remove password before sending user
function safe(u) {
  const { password, ...rest } = u.toObject();
  return rest;
}

// ═══════════════════════════════════════
//  SEED ADMIN
// ═══════════════════════════════════════
const seedAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ email:'admin@hirehub.com' });

    if (!existingAdmin) {
      const hashed = await bcrypt.hash('admin123', 10);
      await User.create({
        name:'Admin',
        email:'admin@hirehub.com',
        password:hashed,
        role:'admin'
      });
      console.log('✅ Admin user created');
    }
  } catch (err) {
    console.error('⚠️ Admin seeding error:', err.message);
  }
};

// ═══════════════════════════════════════
//  AUTH ROUTES
// ═══════════════════════════════════════
app.post('/api/register', async (req,res) => {
  try {
    const {name,email,password,...rest} = req.body;

    if (!name || !email || !password)
      return res.status(400).json({error:'Name, email and password required.'});

    if (await User.findOne({email}))
      return res.status(409).json({error:'Email already registered.'});

    const hashed = await bcrypt.hash(password,10);
    const user = await User.create({name,email,password:hashed,...rest});

    res.status(201).json({message:'Registered!',user:safe(user)});
  } catch(e){
    res.status(500).json({error:e.message});
  }
});

app.post('/api/login', async (req,res) => {
  try {
    const {email,password} = req.body;
    const user = await User.findOne({email});

    if (!user || !(await bcrypt.compare(password,user.password)))
      return res.status(401).json({error:'Invalid credentials.'});

    res.json({message:'Login successful!',user:safe(user)});
  } catch(e){
    res.status(500).json({error:e.message});
  }
});

// ═══════════════════════════════════════
//  JOB ROUTES
// ═══════════════════════════════════════
app.get('/api/jobs', async (req,res) => {
  try {
    res.json(await Job.find().sort({createdAt:-1}));
  } catch(e){
    res.status(500).json({error:e.message});
  }
});

app.post('/api/jobs', async (req,res) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json({message:'Job posted!',job});
  } catch(e){
    res.status(500).json({error:e.message});
  }
});

// ═══════════════════════════════════════
//  APPLICATION ROUTES
// ═══════════════════════════════════════
app.post('/api/applications', async (req,res) => {
  try {
    const {jobId,seekerId,coverLetter} = req.body;

    if (await App.findOne({jobId,seekerId}))
      return res.status(409).json({error:'Already applied'});

    const a = await App.create({jobId,seekerId,coverLetter});
    res.status(201).json({message:'Applied!',application:a});
  } catch(e){
    res.status(500).json({error:e.message});
  }
});

// ═══════════════════════════════════════
//  STATIC FILES
// ═══════════════════════════════════════
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ═══════════════════════════════════════
//  SERVER START
// ═══════════════════════════════════════
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  const dbConnected = await connectDB();

  if (dbConnected) {
    await seedAdmin();
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
};

startServer();