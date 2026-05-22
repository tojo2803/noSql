//Ajout d'une adresse à chaque utilisateur dans la collection Users

db.Users.find().forEach(function(user) {
  const numeroRue = Math.floor(Math.random() * 999) + 1; 
  const nomRue = "Rue "; 
  const ville = ["Paris", "Lyon", "Marseille", "Toulouse", "Nice", "Nantes", "Strasbourg", "Montpellier"];
  const villeAleatoire = ville[Math.floor(Math.random() * ville.length)];
  const zipCodes = ["75001", "69001", "13001", "31000", "06000", "44000", "67000", "34000"];
  const randomZip = zipCodes[Math.floor(Math.random() * zipCodes.length)];

  const addresse = {
    "street": numeroRue + " " + nomRue,
    "city": villeAleatoire,
    "zip": randomZip,
    "country": "France"
  };

  db.Users.updateOne(
    { _id: user._id },
    { $set: { "address": addresse } }
  );
  
});
print("listes des utilisateurs avec adresses mises à jour: ");
db.Users.find().pretty();



//Ajout du champs mebership dans la collection Users dont 30% pour premium et 70% pour standard
(async () => { 
  try {

    print("Tentative de récupération des IDs des utilisateurs...");
    const users = await db.Users.find({}, { _id: 1 }).toArray();
    print(`Récupération terminée. Nombre d'utilisateurs trouvés: ${users.length}`);

    if (users.length === 0) {
      print("Aucun document trouvé dans la collection 'Users'. Impossible d'attribuer le membership.");
      return; 
    }

    const totalUsers = users.length;
    const premiumCount = Math.floor(totalUsers * 0.30);
    const premiumUserIds = [];

    // Mélange aléatoire des utilisateurs (algorithme de Fisher-Yates)
    print("Mélange aléatoire des utilisateurs...");
    for (let i = users.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [users[i], users[j]] = [users[j], users[i]];
    }

    // Sélectionne les IDs pour le statut "premium"
    print("Sélection des IDs pour le statut 'premium'...");
    for (let i = 0; i < premiumCount; i++) {
      if (users[i] && users[i]._id) {
        premiumUserIds.push(users[i]._id);
      } else {
        print("Avertissement: Document utilisateur sans _id trouvé lors de la sélection premium:", users[i]);
      }
    }
    print(`Nombre d'utilisateurs 'premium' à définir: ${premiumUserIds.length}`);

    // Mettre 'premium' pour les utilisateurs sélectionnés
    print("Tentative de mise à jour des utilisateurs 'premium'...");
    const premiumResult = await db.Users.updateMany(
      { _id: { $in: premiumUserIds } },
      { $set: { "membership": "premium" } }
    );
    print("Mise à jour 'premium' terminée. Documents modifiés:", premiumResult.modifiedCount);

    // Mettre 'standard' pour les autres utilisateurs restants
    print("Tentative de mise à jour des utilisateurs 'standard'...");
    const standardResult = await db.Users.updateMany(
      { _id: { $nin: premiumUserIds } },
      { $set: { "membership": "standard" } }
    );
    print("Mise à jour 'standard' terminée. Documents modifiés:", standardResult.modifiedCount);

    print("Script de mise à jour du membership terminé.");

  } catch (error) {
    print("Une erreur est survenue lors de l'exécution du script:", error);
  }
})(); 