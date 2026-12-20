db.orders.aggregate([
  { $group: { _id: "$userId", total: { $sum: "$amount" } } }
]);
