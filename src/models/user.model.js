let users = [];
let nextId = 1;

function findAll() {
  return users.slice();
}

function findById(id) {
  return users.find(u => u.id === id) || null;
}

function create(data) {
  const newUser = {
    id: nextId++,
    name: data.name,
    email: data.email
  };
  users.push(newUser);
  return newUser;
}

function update(id, data) {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return null;
  users[index] = { ...users[index], ...data, id };
  return users[index];
}

function remove(id) {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};

