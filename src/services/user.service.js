const userModel = require('../models/user.model');

function getAllUsers() {
  return userModel.findAll();
}

function getUserById(id) {
  validateId(id);
  const user = userModel.findById(id);
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  return user;
}

function createUser({ name, email }) {
  if (!name || !email) {
    const err = new Error('Missing name or email');
    err.statusCode = 400;
    throw err;
  }
  return userModel.create({ name, email });
}

function updateUser(id, { name, email }) {
  validateId(id);
  const updated = userModel.update(id, { name, email });
  if (!updated) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  return updated;
}

function deleteUser(id) {
  validateId(id);
  const ok = userModel.remove(id);
  if (!ok) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
}

function validateId(id) {
  if (!Number.isInteger(id) || id <= 0) {
    const err = new Error('Invalid id');
    err.statusCode = 400;
    throw err;
  }
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};

