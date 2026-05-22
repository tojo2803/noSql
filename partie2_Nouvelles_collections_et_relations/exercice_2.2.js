//creation du collection "Browsing_history"
db.createCollection("Browsing_history");

(async () => {
  try {
    print("Début de la génération de l'historique de navigation...");

    print("Récupération des IDs des utilisateurs...");
    const users = await db.Users.find({}, { _id: 1 }).toArray();
    if (users.length === 0) {
      print("Aucun utilisateur trouvé dans la collection 'Users'. Impossible de générer l'historique de navigation.");
      return;
    }
    print(`Nombre d'utilisateurs trouvés: ${users.length}`);

    print("Récupération des IDs des produits...");
    const products = await db.Products.find({}, { _id: 1 }).toArray();
    if (products.length === 0) {
      print("Aucun produit trouvé dans la collection 'products'. Impossible de générer l'historique de navigation.");
      return;
    }
    print(`Nombre de produits trouvés: ${products.length}`);

    const BrowseEntries = [];
    const numberOfEntriesToGenerate = 20; // Vous pouvez ajuster ce nombre si vous voulez plus ou moins d'entrées

    print(`Génération de ${numberOfEntriesToGenerate} entrées d'historique de navigation...`);
    for (let i = 0; i < numberOfEntriesToGenerate; i++) {
      const randomUser = users[Math.floor(Math.random() * users.length)];
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      // Date aléatoire au cours des 30 derniers jours
      const randomDate = new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000));

      BrowseEntries.push({
        user_id: randomUser._id,
        product_id: randomProduct._id,
        viewed_at: randomDate
      });
    }
    print(`Insertion de ${BrowseEntries.length} entrées dans la collection 'Browse_history'...`);
    if (BrowseEntries.length > 0) {
        await db.Browsing_history.insertMany(BrowseEntries);
        print("Historique de navigation simulé ajouté avec succès.");
    } else {
        print("Aucune entrée d'historique de navigation à insérer.");
    }

  } catch (error) {
    print("Une erreur est survenue lors de la génération de l'historique de navigation:", error);
  }
})();