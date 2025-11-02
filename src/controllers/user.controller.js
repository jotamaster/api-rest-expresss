const userService = require('../services/user.service');
const { sendSuccess } = require('../utils/response');

function listUsers(req, res, next) {
  try {
    const users = userService.getAllUsers();
    sendSuccess(res, users);
  } catch (error) {
    next(error);
  }
}

function getUserById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const user = userService.getUserById(id);
    sendSuccess(res, user);
  } catch (error) {
    next(error);
  }
}

function createUser(req, res, next) {
  try {
    const { name, email } = req.body || {};
    const user = userService.createUser({ name, email });
    sendSuccess(res, user, 201);
  } catch (error) {
    next(error);
  }
}

function updateUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { name, email } = req.body || {};
    const user = userService.updateUser(id, { name, email });
    sendSuccess(res, user);
  } catch (error) {
    next(error);
  }
}

function deleteUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    userService.deleteUser(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};

