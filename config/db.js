require("dotenv").config();
const mongoose = require("mongoose")

module.exports = () => {
    mongoose 
      .connect(process.env.DB_URL)
      .then(() => {
        console.log("database connected");
      })
      .catch((err) => {
        console.log(err);
      });
};

module.exports = () => {
    mongoose.connect("mongodb://localhost:27017/demo-db").
        then(() => {console.log("database connected")}).
        catch((err)=>{console.log(err)})
}