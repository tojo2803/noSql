//creation du collection "wishlists"
db.createCollection("Wishlists");

// Insertion de données dans la collection "wishlists"
(async () => {
  try {
    print("Début de la création des wishlists...");
    print("Récupération des IDs des utilisateurs...");
    const users = await db.Users.find({}, { _id: 1 }).toArray();
    if (users.length === 0) {
      print("Aucun utilisateur trouvé dans la collection 'Users'. Impossible de créer des wishlists.");
      return;
    }
    print(`Nombre d'utilisateurs trouvés: ${users.length}`);
    print("Récupération des IDs des produits...");
    const products = await db.Products.find({}, { _id: 1 }).toArray();
    if (products.length === 0) {
      print("Aucun produit trouvé dans la collection 'products'. Impossible de créer des wishlists.");
      return;
    }
    print(`Nombre de produits trouvés: ${products.length}`);

    const wishlistInsertions = [];

    print("Génération et insertion des wishlists...");
    for (const user of users) {
      const numProducts = Math.floor(Math.random() * (10 - 5 + 1)) + 5; 
      const selectedProducts = [];
      const shuffledProducts = [...products].sort(() => 0.5 - Math.random()); 

      for (let i = 0; i < numProducts && i < shuffledProducts.length; i++) {
        selectedProducts.push(shuffledProducts[i]._id);
      }

      wishlistInsertions.push({
        user_id: user._id, 
        products: selectedProducts 
      });
    }
    if (wishlistInsertions.length > 0) {
        await db.Wishlists.insertMany(wishlistInsertions);
        print(`Création de ${wishlistInsertions.length} wishlists terminée.`);
    } else {
        print("Aucune wishlist à insérer.");
    }

  } catch (error) {
    print("Une erreur est survenue lors de la création des wishlists:", error);
  }
})();
