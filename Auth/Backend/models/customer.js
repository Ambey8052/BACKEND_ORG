const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
   name: {
      type: String,
      required: true
   },
   email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: /.+\@.+\..+/
   },
   password: {
      type: String,
      required: true,
      minlength: 6
   },
   phone: {
      type: String,
      required: true
   },
   confirm: String
})

const CustomerModel = mongoose.model("customer", CustomerSchema);
module.exports = CustomerModel;