const express = require("express")
const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const app = express()
app.use(express.json())

const secretCode = "dfgdgtfdgfd5454545"
mongoose.connect("mongodb://localhost:27017/demo-db").
    then(() => {console.log("database connected")}).
    catch((err)=>{console.log(err)})

//user creation

const userSchema = mongoose.Schema({
   name: {
        type: String
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ["CONTRIBUTOR", "REVIEWER"],
        required: true
    },
    age: {
        type: Number
    },
    password: {
        type: String,
        required: true
    }
})

const requestSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["PENDING", "APPROVED", "REJECTED"],
        default: "PENDING"
    },
    resubmissionCount: {
        type: Number,
        default: 0
    },
    requestedOn: {
        type: Date,
        default: Date.now
    },
    actionTakenOn: {
        type: Date
    },
    requestedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    requestedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
})

const User = mongoose.model("User",userSchema)
const Request = mongoose.model("Request", requestSchema)

function auth(req,res, next) {
    const authorization = req.headers.authorization;
    if(!authorization) {
        return res.json({"message":"Authorization missing"})
    }
    try {
        const token = authorization.split(" ")[1]
        const decode = jwt.verify(token , secretCode)
        req.user = decode.user
        next()
        
    } catch (err) {
        console.log(err)
        return res.json({"message":"Token is invalid or expired"})
    }
}

app.post('/users/signup',async (req, res) => {
    const name = req.body.name
    const email = req.body.email
    const role = req.body.role
    const age = req.body.age
    const password = req.body.password
    console.log("Name:",name)


    if (!email || !password) {
        return res.json({"message":"invalid request"})
    }

    const userCheck = await User.findOne({email: email})
    console.log("userCheck:", userCheck)
    if(userCheck) {
        return res.json({"message":"eemail already exits"})
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user =  new User({
        name : name,
        email : email,
        password : hashedPassword,
        role:role,
        age:age
    })
    await user.save()
    res.json({"message":"suc"})
})

app.post('/submission-review-system-request/create', auth, async (req,res) => {
   
        const title = req.body.title;
        const description = req.body.description
        const requestedTO = req.body.requestedTo
        if(!title || !description || !requestedTO) {
            return res.json({"message":"Please send all details"})
        }
        const request = Request({
            title: title,
            description: description,
            status: "PENDING",
            requestedBy: req.user,
            requestedTo: requestedTO
        });
        await request.save()
        return res.json({message:"Valid"})

})

app.get("/submission-review-system/my-request",auth,async (req,res) => {
    const requests =  await Request.find({requestedBy: req.user})
    res.json({"requests":requests})
});
app.post("/users/login", async(req, res) => {
    const user =await User.findOne({email: req.body.email})
    if(!user) {
        return res.json({message:"Email is invalid"})
    }
    const isPasswordMatching = await bcrypt.compare(
        req.body.password,user.password)
    if(!isPasswordMatching) {
        return res.json({"message":"password invalid"})
    }    
    
    const token = jwt.sign(
        {user:user._id},
        secretCode,
        {expiresIn:"1h"}
    )
    return res.json({message:"login successfull", token:token})

})


app.listen(3000)