const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'The name is require'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'The field email is require'],
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, '{lease provide a valid email'],
  },
  photo: String,

  password: {
    type: String,
    required: [true, 'The password is required'],
    minlength: 8,
    select: false,
  },
  passwordConfirm: {
    type: String,
    required: [true, 'The password confirm is require'],
    minlength: 8,
    validate: {
      // this works only on save or create new object
      validator: function (el) {
        return el === this.password; // el => current passwordConfirm value
      },
      message: 'Passwords are not the same',
    },
  },
});

userSchema.pre('save', async function () {
  // Only run this function if password actually modified
  if (!this.isModified('password')) return;

  // Hash the password with cost of 12
  this.password = await bcrypt.hash(this.password, 12);

  // Delete passwordConfirm field
  this.passwordConfirm = undefined;
});

userSchema.methods.correctPassword = async function (
  candidatePassword,
  userPassword,
) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

const User = mongoose.model('User', userSchema);

module.exports = User;
