db.orders.aggregate([
  { $addFields: { totalWithTax: { $multiply: ["$total", 1.1] } } }
]);
