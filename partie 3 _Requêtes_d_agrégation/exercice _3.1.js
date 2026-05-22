db.Orders.aggregate([
  {
    $match: {
      status: "completed"
    }
  },
  {
    $project: {
      year: { $year: "$order_date" },
      month: { $month: "$order_date" },
      total_amount: 1
    }
  },
  {
    $group: {
      _id: { year: "$year", month: "$month" },
      monthlyRevenue: { $sum: "$total_amount" }
    }
  },
  {
    $sort: {
      "_id.year": 1,
      "_id.month": 1
    }
  }
]);