const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const studentSchema = new Schema({
    studentname: {type: String, required: false},
    age: {type: Number, required: false},
    email: {type: String, required: false, unique: true},
    phone: {type: Number, required: false},
    address: {type: String, required: false},
    photo: {type: String}
});

module.exports = mongoose.model('student', studentSchema);