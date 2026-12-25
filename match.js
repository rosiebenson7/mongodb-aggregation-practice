db.orders.aggregate([
  { $match: { status: "paid", total: { $gte: 100 } } }
]);
