db.Orders.aggregate([
  {
    $unwind: "$items",
  },

  {
    $group: {
      _id: "$_id",
      productIdsInOrder: { $push: "$items.productId" },
    },
  },

  {
    $project: {
      _id: 0,
      pairs: {
        $reduce: {
          input: "$productIdsInOrder",
          initialValue: [],
          in: {
            $concatArrays: [
              "$$value",
              {
                $map: {
                  input: {
                    $filter: {
                      input: "$productIdsInOrder",
                      as: "otherProduct",

                      cond: { $gt: ["$$otherProduct", "$$this"] },
                    },
                  },
                  as: "currentProduct",
                  in: {
                    $let: {
                      vars: {
                        sortedPair: {
                          $sortArray: {
                            input: ["$$this", "$$currentProduct"],
                            sortBy: 1,
                          },
                        },
                      },

                      in: {
                        $concat: [
                          { $toString: { $arrayElemAt: ["$$sortedPair", 0] } },
                          "-",
                          { $toString: { $arrayElemAt: ["$$sortedPair", 1] } },
                        ],
                      },
                    },
                  },
                },
              },
            ],
          },
        },
      },
    },
  },

  {
    $unwind: "$pairs",
  },

  {
    $group: {
      _id: "$pairs",
      count: { $sum: 1 },
    },
  },

  {
    $sort: {
      count: -1,
    },
  },

  {
    $limit: 10,
  },

  {
    $project: {
      _id: 0,
      PairedProductIds: "$_id",
      Occurrences: "$count",
    },
  },
]);
