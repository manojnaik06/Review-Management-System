const express = requir("express")
const router = express.Router()
const auth = requie("../middlewares/auth")

 const Request = require("../models/requestModel")
router.post('/create', auth, async (req,res) => {
   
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

router.get("/submission-review-system/my-request",auth,async (req,res) => {
    const requests =  await Request.find({requestedBy: req.user})
    res.json({"requests":requests})
});

module.export = router