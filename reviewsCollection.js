db.createCollection("Reviews")

db.Reviews.insertMany([
  {
    _id: 1,
    productId: 1,
    userId: 1,
    rating: 5,
    comment: "Excellent product! Highly recommend.",
    createdAt: new Date(),
  },
  {
    _id: 2,
    productId: 2,
    userId: 2,
    rating: 4,
    comment: "Very good quality, but a bit expensive.",
    createdAt: new Date(),
  },
  {
    _id: 3,
    productId: 3,
    userId: 3,
    rating: 3,
    comment: "Average product, nothing special.",
    createdAt: new Date(),
  },
  {
    _id: 4,
    productId: 4,
    userId: 4,
    rating: 2,
    comment: "Not satisfied, it broke after a week.",
    createdAt: new Date(),
  },
]);
