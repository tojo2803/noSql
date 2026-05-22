//creation du collection "orders"
db.createCollection("Orders");

// Insertion de données dans la collection "Orders"
db.Carts.aggregate([
  {
    $lookup: {
      from: "Products",
      localField: "items.productId",
      foreignField: "_id",
      as: "productDetails"
    }
  },
  {
    $addFields: {
      total_amount: {
        $sum: {
          $map: {
            input: "$items",
            as: "item",
            in: {
              $multiply: [
                "$$item.quantity",
                {
                  $arrayElemAt: [
                    "$productDetails.price",
                    { $indexOfArray: ["$productDetails._id", "$$item.product_id"] }
                  ]
                }
              ]
            }
          }
        }
      },
      order_date: {
        $dateSubtract: {
          startDate: new Date(),
          unit: "day",
          amount: { $floor: { $multiply: [ { $rand: {} }, 90 ] } } 
        }
      },
      status: "processing"
    }
  },
  {
    $project: {
      _id: 0, 
      order_id: "$_id", 
      userId: 1,
      items: 1,
      total_amount: 1,
      status: 1,
      order_date: 1
    }
  },
  {
    $merge: {
      into: "Orders"
    }
  }
]);