
const {model}= require('mongoose');
const {UserSchema}= require('../schemas/user');

const UserModel= new model('users', UserSchema);

module.exports={UserModel};