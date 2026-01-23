const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  name: String,
  email: String,
  pnumber: String,
  date: Date,
  size: Number,
  approval: Boolean,
  request: String,
});


const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },  
  password: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
   reservation: [
    requestSchema
   ],

});

const User = mongoose.model("User", userSchema);

module.exports = User

