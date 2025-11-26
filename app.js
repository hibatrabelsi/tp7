const express = require('express');
const bodyParser = require('body-parser');
const Livre = require('./models/Livre');
require('./database'); // Connexion à MongoDB

const app = express();
const port = 3000;

app.use(bodyParser.json());

//  Route : Ajouter un livre
app.post('/livres', async (req, res) => {
  try {
    const livre = new Livre(req.body);
    await livre.save();
    res.status(201).json({ message: "Livre ajouté avec succès", livre });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de l'ajout du livre", error: err });
  }
});

//  Route : Afficher tous les livres
app.get('/livres', async (req, res) => {
  try {
    const livres = await Livre.find();
    res.status(200).json(livres);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération", error: err });
  }
});

//  Route : Mettre à jour un livre
app.put('/livres/:id', async (req, res) => {
  try {
    const livre = await Livre.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!livre) {
      return res.status(404).json({ message: "Livre non trouvé" });
    }

    res.status(200).json({ message: "Livre mis à jour", livre });
  } catch (err) {
    res.status(500).json({ message: "Erreur mise à jour", error: err });
  }
});

//  Route : Supprimer un livre
app.delete('/livres/:id', async (req, res) => {
  try {
    const livre = await Livre.findByIdAndDelete(req.params.id);

    if (!livre) {
      return res.status(404).json({ message: "Livre non trouvé" });
    }

    res.status(200).json({ message: "Livre supprimé" });
  } catch (err) {
    res.status(500).json({ message: "Erreur suppression", error: err });
  }
});

app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}`);
});
