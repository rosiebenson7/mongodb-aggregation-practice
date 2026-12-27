db.products.aggregate([
  { $facet: {
      byCategory: [{ $group: { _id: "$category", count: { $sum: 1 } } }],
      topPrice: [{ $sort: { price: -1 } }, { $limit: 5 }]
  }}
]);
