const { Schema, model } = require('mongoose');

const contactSchema = new Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String },
  phone: { type: Number },
  message: { type: String, required: true },
  type:{
    type: String,
    enum:['contact', 'talk'],
    default: 'contact'
  },
  date: { type: Date, default: Date.now }, // optional: track submission time
});

const Contact = model("Contact", contactSchema);
module.exports = Contact;