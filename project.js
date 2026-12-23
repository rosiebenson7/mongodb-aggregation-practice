db.users.aggregate([
  { $project: { name: 1, email: 1, _id: 0 } }
]);
