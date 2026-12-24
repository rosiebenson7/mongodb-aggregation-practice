db.users.aggregate([
  { $sort: { createdAt: -1 } },
  { $limit: 10 }
]);
