// Base de données nutritionnelle française (valeurs moyennes CIQUAL pour 100g)
// unit: étiquette de portion courante, unitGrams: poids en g d'une portion

window.FOODS_DB = [
  // === PROTÉINES : VIANDES, VOLAILLES, ŒUFS ===
  { id: 'poulet_blanc', name: 'Blanc de poulet (cuit)', cat: 'Protéines', kcal: 165, p: 31.0, l: 3.6, g: 0.0, unit: 'filet', unitGrams: 130 },
  { id: 'dinde_escalope', name: 'Escalope de dinde (cuite)', cat: 'Protéines', kcal: 147, p: 30.1, l: 2.1, g: 0.0, unit: 'escalope', unitGrams: 130 },
  { id: 'boeuf_steak_5', name: 'Steak haché 5% MG (cuit)', cat: 'Protéines', kcal: 137, p: 26.0, l: 3.5, g: 0.0, unit: 'steak', unitGrams: 100 },
  { id: 'boeuf_steak_15', name: 'Steak haché 15% MG (cuit)', cat: 'Protéines', kcal: 235, p: 24.0, l: 15.0, g: 0.0, unit: 'steak', unitGrams: 100 },
  { id: 'boeuf_bavette', name: 'Bavette de bœuf (grillée)', cat: 'Protéines', kcal: 175, p: 27.5, l: 7.0, g: 0.0, unit: 'pièce', unitGrams: 150 },
  { id: 'jambon_blanc', name: 'Jambon blanc dégraissé', cat: 'Protéines', kcal: 112, p: 21.0, l: 2.5, g: 1.0, unit: 'tranche', unitGrams: 40 },
  { id: 'jambon_cru', name: 'Jambon cru / Serrano', cat: 'Protéines', kcal: 240, p: 30.0, l: 13.0, g: 0.5, unit: 'tranche', unitGrams: 25 },
  { id: 'blanc_dinde_tr', name: 'Blanc de dinde en tranches', cat: 'Protéines', kcal: 105, p: 21.5, l: 1.5, g: 1.0, unit: 'tranche', unitGrams: 35 },
  { id: 'porc_filet_mignon', name: 'Filet mignon de porc (cuit)', cat: 'Protéines', kcal: 160, p: 28.0, l: 5.0, g: 0.0, unit: 'portion', unitGrams: 130 },
  { id: 'oeuf_entier', name: 'Œuf entier (dur / poêlé)', cat: 'Protéines', kcal: 145, p: 12.6, l: 9.8, g: 0.7, unit: 'œuf', unitGrams: 60 },
  { id: 'blanc_oeuf', name: 'Blanc d\'œuf', cat: 'Protéines', kcal: 52, p: 10.9, l: 0.2, g: 0.7, unit: 'blanc', unitGrams: 35 },
  { id: 'tofu_nature', name: 'Tofu ferme nature', cat: 'Protéines', kcal: 135, p: 14.0, l: 8.0, g: 1.8, unit: 'portion', unitGrams: 100 },

  // === POISSONS & FRUITS DE MER ===
  { id: 'saumon_cuit', name: 'Saumon (cuit / grillé)', cat: 'Poissons', kcal: 206, p: 22.1, l: 12.4, g: 0.0, unit: 'pavé', unitGrams: 130 },
  { id: 'saumon_fume', name: 'Saumon fumé', cat: 'Poissons', kcal: 180, p: 22.0, l: 10.0, g: 0.5, unit: 'tranche', unitGrams: 35 },
  { id: 'cabillaud', name: 'Cabillaud (cuit vapeur)', cat: 'Poissons', kcal: 92, p: 20.5, l: 0.8, g: 0.0, unit: 'dos', unitGrams: 140 },
  { id: 'colin', name: 'Colin / Lieu noir (cuit)', cat: 'Poissons', kcal: 96, p: 21.0, l: 1.1, g: 0.0, unit: 'filet', unitGrams: 130 },
  { id: 'thon_naturel', name: 'Thon au naturel (égoutté)', cat: 'Poissons', kcal: 116, p: 26.0, l: 1.0, g: 0.0, unit: 'boîte', unitGrams: 112 },
  { id: 'sardines_huile', name: 'Sardines à l\'huile (égouttées)', cat: 'Poissons', kcal: 208, p: 24.6, l: 11.5, g: 0.0, unit: 'boîte', unitGrams: 90 },
  { id: 'maquereau', name: 'Maquereau (filet cuit)', cat: 'Poissons', kcal: 220, p: 21.0, l: 15.0, g: 0.0, unit: 'filet', unitGrams: 100 },
  { id: 'crevettes', name: 'Crevettes roses (décortiquées)', cat: 'Poissons', kcal: 94, p: 21.0, l: 1.0, g: 0.2, unit: 'portion', unitGrams: 100 },
  { id: 'truite_fumee', name: 'Truite fumée', cat: 'Poissons', kcal: 145, p: 23.0, l: 5.5, g: 0.5, unit: 'tranche', unitGrams: 35 },

  // === PRODUITS LAITIERS & FROMAGES ===
  { id: 'skyr', name: 'Skyr nature 0%', cat: 'Laitages', kcal: 62, p: 10.0, l: 0.2, g: 4.0, unit: 'pot', unitGrams: 140 },
  { id: 'fromage_blanc_0', name: 'Fromage blanc 0% MG', cat: 'Laitages', kcal: 47, p: 7.5, l: 0.2, g: 3.8, unit: 'bol', unitGrams: 150 },
  { id: 'fromage_blanc_3', name: 'Fromage blanc 3% MG', cat: 'Laitages', kcal: 73, p: 7.2, l: 3.1, g: 3.9, unit: 'bol', unitGrams: 150 },
  { id: 'yaourt_nature', name: 'Yaourt nature entier', cat: 'Laitages', kcal: 61, p: 3.8, l: 3.2, g: 4.6, unit: 'pot', unitGrams: 125 },
  { id: 'yaourt_grec', name: 'Yaourt grec nature', cat: 'Laitages', kcal: 118, p: 5.5, l: 9.0, g: 3.8, unit: 'pot', unitGrams: 150 },
  { id: 'lait_demi', name: 'Lait demi-écrémé', cat: 'Laitages', kcal: 46, p: 3.2, l: 1.5, g: 4.8, unit: 'verre (200ml)', unitGrams: 200 },
  { id: 'lait_amande', name: 'Boisson amande sans sucre', cat: 'Laitages', kcal: 15, p: 0.5, l: 1.2, g: 0.2, unit: 'verre (200ml)', unitGrams: 200 },
  { id: 'lait_soja', name: 'Boisson soja nature sans sucre', cat: 'Laitages', kcal: 36, p: 3.5, l: 2.0, g: 0.8, unit: 'verre (200ml)', unitGrams: 200 },
  { id: 'emmental', name: 'Emmental / Comté râpé', cat: 'Laitages', kcal: 385, p: 28.0, l: 30.0, g: 0.5, unit: 'portion', unitGrams: 30 },
  { id: 'mozzarella', name: 'Mozzarella (boule)', cat: 'Laitages', kcal: 245, p: 18.0, l: 18.5, g: 1.5, unit: '½ boule', unitGrams: 62 },
  { id: 'feta', name: 'Feta', cat: 'Laitages', kcal: 265, p: 14.5, l: 21.5, g: 2.0, unit: 'portion', unitGrams: 30 },
  { id: 'chevre_frais', name: 'Fromage de chèvre frais', cat: 'Laitages', kcal: 185, p: 10.5, l: 14.5, g: 2.5, unit: 'portion', unitGrams: 30 },
  { id: 'camembert', name: 'Camembert', cat: 'Laitages', kcal: 290, p: 20.0, l: 23.0, g: 0.5, unit: 'portion', unitGrams: 30 },
  { id: 'cottage_cheese', name: 'Cottage cheese', cat: 'Laitages', kcal: 98, p: 11.5, l: 4.3, g: 3.2, unit: 'portion', unitGrams: 100 },
  { id: 'parmesan', name: 'Parmesan râpé', cat: 'Laitages', kcal: 405, p: 35.0, l: 29.0, g: 0.5, unit: 'c. à soupe', unitGrams: 10 },

  // === FÉCULENTS, CÉRÉALES & LÉGUMINEUSES ===
  { id: 'riz_basmati_cuit', name: 'Riz basmati (cuit)', cat: 'Féculents', kcal: 130, p: 2.7, l: 0.3, g: 28.5, unit: 'portion', unitGrams: 150 },
  { id: 'riz_complet_cuit', name: 'Riz complet (cuit)', cat: 'Féculents', kcal: 123, p: 2.7, l: 1.0, g: 25.5, unit: 'portion', unitGrams: 150 },
  { id: 'pates_cuites', name: 'Pâtes blanches (cuites)', cat: 'Féculents', kcal: 148, p: 5.2, l: 0.9, g: 29.5, unit: 'portion', unitGrams: 150 },
  { id: 'pates_completes', name: 'Pâtes complètes (cuites)', cat: 'Féculents', kcal: 138, p: 5.5, l: 1.1, g: 26.0, unit: 'portion', unitGrams: 150 },
  { id: 'quinoa_cuit', name: 'Quinoa (cuit)', cat: 'Féculents', kcal: 120, p: 4.4, l: 1.9, g: 21.3, unit: 'portion', unitGrams: 150 },
  { id: 'boulgour_cuit', name: 'Boulgour / Semoule (cuit)', cat: 'Féculents', kcal: 112, p: 3.6, l: 0.4, g: 23.0, unit: 'portion', unitGrams: 150 },
  { id: 'pomme_de_terre', name: 'Pomme de terre (vapeur / eau)', cat: 'Féculents', kcal: 82, p: 2.0, l: 0.1, g: 18.0, unit: 'moyenne', unitGrams: 150 },
  { id: 'patate_douce', name: 'Patate douce (cuite)', cat: 'Féculents', kcal: 90, p: 1.6, l: 0.2, g: 20.5, unit: 'portion', unitGrams: 150 },
  { id: 'flocons_avoine', name: 'Flocons d\'avoine (secs)', cat: 'Féculents', kcal: 368, p: 13.5, l: 6.9, g: 59.0, unit: 'portion', unitGrams: 40 },
  { id: 'pain_complet', name: 'Pain complet / aux céréales', cat: 'Féculents', kcal: 248, p: 9.0, l: 2.2, g: 46.0, unit: 'tranche', unitGrams: 35 },
  { id: 'baguette', name: 'Baguette de tradition', cat: 'Féculents', kcal: 278, p: 8.5, l: 1.2, g: 57.5, unit: '¼ baguette', unitGrams: 60 },
  { id: 'pain_mie_complet', name: 'Pain de mie complet', cat: 'Féculents', kcal: 258, p: 9.5, l: 4.2, g: 44.0, unit: 'tranche', unitGrams: 35 },
  { id: 'wrap_ble', name: 'Tortilla / Wrap de blé', cat: 'Féculents', kcal: 305, p: 8.5, l: 7.5, g: 50.0, unit: 'galette', unitGrams: 60 },
  { id: 'lentilles_cuites', name: 'Lentilles (cuites)', cat: 'Féculents', kcal: 116, p: 9.0, l: 0.4, g: 16.5, unit: 'portion', unitGrams: 150 },
  { id: 'pois_chiches', name: 'Pois chiches (cuits)', cat: 'Féculents', kcal: 145, p: 8.2, l: 2.5, g: 21.0, unit: 'portion', unitGrams: 120 },
  { id: 'haricots_rouges', name: 'Haricots rouges (cuits)', cat: 'Féculents', kcal: 124, p: 8.5, l: 0.5, g: 19.5, unit: 'portion', unitGrams: 120 },
  { id: 'muesli_sans_sucre', name: 'Muesli sans sucre ajouté', cat: 'Féculents', kcal: 360, p: 11.0, l: 7.5, g: 59.0, unit: 'portion', unitGrams: 40 },
  { id: 'galette_riz', name: 'Galette de riz complet', cat: 'Féculents', kcal: 385, p: 7.5, l: 2.8, g: 81.0, unit: 'galette', unitGrams: 10 },

  // === LÉGUMES ===
  { id: 'courgette', name: 'Courgette (cuite ou crue)', cat: 'Légumes', kcal: 17, p: 1.2, l: 0.3, g: 2.4, unit: 'moyenne', unitGrams: 200 },
  { id: 'brocoli', name: 'Brocoli (cuit vapeur)', cat: 'Légumes', kcal: 34, p: 2.8, l: 0.4, g: 4.0, unit: 'portion', unitGrams: 150 },
  { id: 'haricots_verts', name: 'Haricots verts (cuits)', cat: 'Légumes', kcal: 31, p: 1.9, l: 0.2, g: 4.5, unit: 'portion', unitGrams: 150 },
  { id: 'carotte', name: 'Carotte (crue ou cuite)', cat: 'Légumes', kcal: 38, p: 0.8, l: 0.2, g: 7.6, unit: 'moyenne', unitGrams: 100 },
  { id: 'tomate', name: 'Tomate / Tomates cerises', cat: 'Légumes', kcal: 19, p: 0.9, l: 0.2, g: 3.2, unit: 'moyenne', unitGrams: 120 },
  { id: 'concombre', name: 'Concombre', cat: 'Légumes', kcal: 14, p: 0.6, l: 0.1, g: 2.5, unit: '½ concombre', unitGrams: 150 },
  { id: 'salade_verte', name: 'Salade verte / Mâche / Roquette', cat: 'Légumes', kcal: 16, p: 1.5, l: 0.3, g: 1.8, unit: 'bol', unitGrams: 60 },
  { id: 'epinards', name: 'Épinards (cuits ou frais)', cat: 'Légumes', kcal: 23, p: 2.9, l: 0.4, g: 1.4, unit: 'portion', unitGrams: 150 },
  { id: 'champignons', name: 'Champignons de Paris', cat: 'Légumes', kcal: 22, p: 2.8, l: 0.3, g: 1.9, unit: 'portion', unitGrams: 100 },
  { id: 'poivron', name: 'Poivron (rouge / vert / jaune)', cat: 'Légumes', kcal: 28, p: 1.0, l: 0.3, g: 5.0, unit: '½ poivron', unitGrams: 80 },
  { id: 'aubergine', name: 'Aubergine (cuite)', cat: 'Légumes', kcal: 25, p: 1.0, l: 0.2, g: 4.2, unit: 'portion', unitGrams: 150 },
  { id: 'chou_fleur', name: 'Chou-fleur (cuit)', cat: 'Légumes', kcal: 25, p: 2.0, l: 0.3, g: 3.0, unit: 'portion', unitGrams: 150 },
  { id: 'poireau', name: 'Poireau (cuit)', cat: 'Légumes', kcal: 29, p: 1.2, l: 0.2, g: 4.8, unit: 'portion', unitGrams: 150 },
  { id: 'ratatouille', name: 'Ratatouille maison', cat: 'Légumes', kcal: 62, p: 1.3, l: 3.6, g: 5.5, unit: 'portion', unitGrams: 200 },
  { id: 'soupe_legumes', name: 'Soupe / Velouté de légumes', cat: 'Légumes', kcal: 38, p: 1.1, l: 1.2, g: 5.2, unit: 'bol (250ml)', unitGrams: 250 },
  { id: 'oignon', name: 'Oignon', cat: 'Légumes', kcal: 39, p: 1.1, l: 0.1, g: 7.5, unit: 'moyen', unitGrams: 80 },

  // === FRUITS ===
  { id: 'pomme', name: 'Pomme', cat: 'Fruits', kcal: 54, p: 0.3, l: 0.2, g: 12.0, unit: 'pomme', unitGrams: 150 },
  { id: 'banane', name: 'Banane', cat: 'Fruits', kcal: 90, p: 1.1, l: 0.3, g: 20.5, unit: 'banane', unitGrams: 120 },
  { id: 'poire', name: 'Poire', cat: 'Fruits', kcal: 57, p: 0.4, l: 0.2, g: 12.5, unit: 'poire', unitGrams: 150 },
  { id: 'orange', name: 'Orange', cat: 'Fruits', kcal: 47, p: 0.9, l: 0.2, g: 10.0, unit: 'orange', unitGrams: 160 },
  { id: 'clementine', name: 'Clémentine / Mandarine', cat: 'Fruits', kcal: 47, p: 0.8, l: 0.2, g: 10.2, unit: 'clémentine', unitGrams: 75 },
  { id: 'kiwi', name: 'Kiwi', cat: 'Fruits', kcal: 60, p: 1.1, l: 0.5, g: 11.5, unit: 'kiwi', unitGrams: 75 },
  { id: 'fraises', name: 'Fraises', cat: 'Fruits', kcal: 35, p: 0.7, l: 0.3, g: 6.5, unit: 'portion', unitGrams: 150 },
  { id: 'framboises', name: 'Framboises / Myrtilles', cat: 'Fruits', kcal: 48, p: 1.0, l: 0.5, g: 8.5, unit: 'portion', unitGrams: 100 },
  { id: 'raisin', name: 'Raisin', cat: 'Fruits', kcal: 72, p: 0.7, l: 0.2, g: 16.5, unit: 'grappe', unitGrams: 120 },
  { id: 'mangue', name: 'Mangue', cat: 'Fruits', kcal: 63, p: 0.8, l: 0.4, g: 13.8, unit: '½ mangue', unitGrams: 150 },
  { id: 'compote_ssa', name: 'Compote de pommes sans sucre', cat: 'Fruits', kcal: 55, p: 0.3, l: 0.2, g: 12.5, unit: 'pot / gourde', unitGrams: 100 },

  // === BONNES GRAISSES, OLÉAGINEUX & SAUCES ===
  { id: 'huile_olive', name: 'Huile d\'olive', cat: 'Lipides', kcal: 884, p: 0.0, l: 100.0, g: 0.0, unit: 'c. à soupe', unitGrams: 10 },
  { id: 'beurre', name: 'Beurre', cat: 'Lipides', kcal: 745, p: 0.7, l: 82.0, g: 0.5, unit: 'noisette', unitGrams: 10 },
  { id: 'avocat', name: 'Avocat', cat: 'Lipides', kcal: 165, p: 2.0, l: 15.0, g: 2.0, unit: '½ avocat', unitGrams: 75 },
  { id: 'amandes', name: 'Amandes nature', cat: 'Lipides', kcal: 595, p: 21.0, l: 51.0, g: 9.5, unit: 'poignée (15g)', unitGrams: 15 },
  { id: 'noix', name: 'Noix / Cerneaux de noix', cat: 'Lipides', kcal: 660, p: 15.0, l: 64.0, g: 7.0, unit: 'poignée (15g)', unitGrams: 15 },
  { id: 'beurre_cacahuete', name: 'Beurre de cacahuète 100%', cat: 'Lipides', kcal: 605, p: 26.0, l: 50.0, g: 11.0, unit: 'c. à soupe', unitGrams: 15 },
  { id: 'graines_chia', name: 'Graines de chia', cat: 'Lipides', kcal: 486, p: 16.5, l: 31.0, g: 8.0, unit: 'c. à soupe', unitGrams: 12 },
  { id: 'houmous', name: 'Houmous', cat: 'Lipides', kcal: 245, p: 7.5, l: 17.5, g: 12.5, unit: 'c. à soupe', unitGrams: 25 },
  { id: 'vinaigrette', name: 'Vinaigrette classique', cat: 'Lipides', kcal: 380, p: 0.4, l: 40.0, g: 3.0, unit: 'c. à soupe', unitGrams: 15 },
  { id: 'creme_fraiche_15', name: 'Crème fraîche légère 15%', cat: 'Lipides', kcal: 165, p: 2.8, l: 15.0, g: 4.5, unit: 'c. à soupe', unitGrams: 20 },
  { id: 'pesto', name: 'Sauce pesto basilic', cat: 'Lipides', kcal: 420, p: 5.0, l: 41.0, g: 6.5, unit: 'c. à soupe', unitGrams: 20 },

  // === PETIT-DÉJ, EXTRAS & BOISSONS ===
  { id: 'chocolat_noir_70', name: 'Chocolat noir 70%', cat: 'Extras', kcal: 565, p: 8.0, l: 41.0, g: 34.0, unit: 'carré', unitGrams: 10 },
  { id: 'miel', name: 'Miel', cat: 'Extras', kcal: 315, p: 0.4, l: 0.0, g: 78.0, unit: 'c. à café', unitGrams: 8 },
  { id: 'confiture', name: 'Confiture allégée en sucre', cat: 'Extras', kcal: 170, p: 0.4, l: 0.1, g: 41.0, unit: 'c. à soupe', unitGrams: 20 },
  { id: 'croissant', name: 'Croissant au beurre', cat: 'Extras', kcal: 415, p: 8.2, l: 21.5, g: 46.0, unit: 'croissant', unitGrams: 55 },
  { id: 'pain_chocolat', name: 'Pain au chocolat', cat: 'Extras', kcal: 425, p: 7.8, l: 22.0, g: 48.0, unit: 'pièce', unitGrams: 65 },
  { id: 'cafe_noir', name: 'Café noir / Thé sans sucre', cat: 'Boissons', kcal: 2, p: 0.1, l: 0.0, g: 0.3, unit: 'tasse', unitGrams: 150 },
  { id: 'jus_orange', name: 'Jus d\'orange pur jus', cat: 'Boissons', kcal: 45, p: 0.7, l: 0.1, g: 9.8, unit: 'verre (200ml)', unitGrams: 200 },
  { id: 'vin_rouge', name: 'Vin rouge / blanc (sec)', cat: 'Boissons', kcal: 75, p: 0.1, l: 0.0, g: 2.0, unit: 'verre (12cl)', unitGrams: 120 },
  { id: 'whey_proteine', name: 'Protéine en poudre (Whey)', cat: 'Protéines', kcal: 385, p: 78.0, l: 5.0, g: 7.0, unit: 'dose', unitGrams: 30 },

  // === PLATS COURANTS ===
  { id: 'salade_cesar', name: 'Salade César au poulet', cat: 'Plats', kcal: 145, p: 11.5, l: 8.5, g: 5.5, unit: 'assiette', unitGrams: 300 },
  { id: 'poke_saumon', name: 'Poke bowl saumon avocat riz', cat: 'Plats', kcal: 155, p: 9.0, l: 6.0, g: 16.5, unit: 'bol', unitGrams: 380 },
  { id: 'quiche_lorraine', name: 'Quiche lorraine', cat: 'Plats', kcal: 265, p: 10.5, l: 17.5, g: 16.5, unit: 'part', unitGrams: 150 },
  { id: 'pizza_margherita', name: 'Pizza Margherita', cat: 'Plats', kcal: 245, p: 10.0, l: 8.5, g: 31.0, unit: '½ pizza', unitGrams: 180 },
  { id: 'sushi_saumon', name: 'Sushi / Maki saumon', cat: 'Plats', kcal: 155, p: 7.5, l: 3.5, g: 23.0, unit: '6 pièces', unitGrams: 180 },
  { id: 'omelette_2_oeufs', name: 'Omelette nature (2 œufs)', cat: 'Plats', kcal: 155, p: 11.5, l: 11.5, g: 1.0, unit: 'omelette', unitGrams: 130 },
  { id: 'bol_porridge', name: 'Porridge avoine + lait + fruits', cat: 'Plats', kcal: 115, p: 4.5, l: 2.5, g: 18.0, unit: 'bol', unitGrams: 280 }
];

// Suggestions de repas équilibrés pour le mode Assistant local (sans clé API)
window.MEAL_IDEAS = [
  // Petits-déjeuners
  {
    mealType: 'petit-dej',
    title: 'Bol Skyr, avoine & framboises',
    desc: '140g de Skyr 0%, 35g de flocons d\'avoine, 80g de framboises, 10g d\'amandes',
    kcal: 315, p: 21, l: 8, g: 38,
    items: [
      { name: 'Skyr nature 0%', grams: 140, kcal: 87, p: 14.0, l: 0.3, g: 5.6 },
      { name: 'Flocons d\'avoine (secs)', grams: 35, kcal: 129, p: 4.7, l: 2.4, g: 20.7 },
      { name: 'Framboises / Myrtilles', grams: 80, kcal: 38, p: 0.8, l: 0.4, g: 6.8 },
      { name: 'Amandes nature', grams: 10, kcal: 60, p: 2.1, l: 5.1, g: 1.0 }
    ]
  },
  {
    mealType: 'petit-dej',
    title: 'Tartine œuf & avocat sur pain complet',
    desc: '1 tranche de pain complet (40g), 2 œufs mollets, ¼ d\'avocat (40g)',
    kcal: 340, p: 19, l: 19, g: 20,
    items: [
      { name: 'Pain complet / aux céréales', grams: 40, kcal: 99, p: 3.6, l: 0.9, g: 18.4 },
      { name: 'Œuf entier (dur / poêlé)', grams: 120, kcal: 174, p: 15.1, l: 11.8, g: 0.8 },
      { name: 'Avocat', grams: 40, kcal: 66, p: 0.8, l: 6.0, g: 0.8 }
    ]
  },
  // Déjeuners
  {
    mealType: 'dejeuner',
    title: 'Poulet grillé, riz basmati & brocolis',
    desc: '140g blanc de poulet, 130g riz basmati cuit, 180g brocolis vapeur, 1 c.à.s huile d\'olive',
    kcal: 550, p: 52, l: 16, g: 44,
    items: [
      { name: 'Blanc de poulet (cuit)', grams: 140, kcal: 231, p: 43.4, l: 5.0, g: 0.0 },
      { name: 'Riz basmati (cuit)', grams: 130, kcal: 169, p: 3.5, l: 0.4, g: 37.1 },
      { name: 'Brocoli (cuit vapeur)', grams: 180, kcal: 61, p: 5.0, l: 0.7, g: 7.2 },
      { name: 'Huile d\'olive', grams: 10, kcal: 88, p: 0.0, l: 10.0, g: 0.0 }
    ]
  },
  {
    mealType: 'dejeuner',
    title: 'Pavé de saumon, patate douce & haricots verts',
    desc: '120g saumon grillé, 150g patate douce, 150g haricots verts',
    kcal: 429, p: 32, l: 15, g: 38,
    items: [
      { name: 'Saumon (cuit / grillé)', grams: 120, kcal: 247, p: 26.5, l: 14.9, g: 0.0 },
      { name: 'Patate douce (cuite)', grams: 150, kcal: 135, p: 2.4, l: 0.3, g: 30.8 },
      { name: 'Haricots verts (cuits)', grams: 150, kcal: 47, p: 2.9, l: 0.3, g: 6.8 }
    ]
  },
  {
    mealType: 'dejeuner',
    title: 'Bowl thon, quinoa, concombre & feta',
    desc: '1 boîte thon naturel (112g), 120g quinoa cuit, 150g concombre, 30g feta, 5g huile d\'olive',
    kcal: 419, p: 40, l: 15, g: 30,
    items: [
      { name: 'Thon au naturel (égoutté)', grams: 112, kcal: 130, p: 29.1, l: 1.1, g: 0.0 },
      { name: 'Quinoa (cuit)', grams: 120, kcal: 144, p: 5.3, l: 2.3, g: 25.6 },
      { name: 'Concombre', grams: 150, kcal: 21, p: 0.9, l: 0.2, g: 3.8 },
      { name: 'Feta', grams: 30, kcal: 80, p: 4.4, l: 6.5, g: 0.6 },
      { name: 'Huile d\'olive', grams: 5, kcal: 44, p: 0.0, l: 5.0, g: 0.0 }
    ]
  },
  // Dîners (plus légers & riches en protéines)
  {
    mealType: 'diner',
    title: 'Dos de cabillaud, ratatouille & riz léger',
    desc: '150g cabillaud vapeur, 200g ratatouille, 80g riz basmati cuit',
    kcal: 366, p: 35, l: 9, g: 34,
    items: [
      { name: 'Cabillaud (cuit vapeur)', grams: 150, kcal: 138, p: 30.8, l: 1.2, g: 0.0 },
      { name: 'Ratatouille maison', grams: 200, kcal: 124, p: 2.6, l: 7.2, g: 11.0 },
      { name: 'Riz basmati (cuit)', grams: 80, kcal: 104, p: 2.2, l: 0.2, g: 22.8 }
    ]
  },
  {
    mealType: 'diner',
    title: 'Omelette aux champignons & épinards + salade',
    desc: '2 œufs + 1 blanc, 120g champignons, 150g épinards, 1 c.à.c huile d\'olive',
    kcal: 296, p: 26, l: 18, g: 5,
    items: [
      { name: 'Œuf entier (dur / poêlé)', grams: 120, kcal: 174, p: 15.1, l: 11.8, g: 0.8 },
      { name: 'Blanc d\'œuf', grams: 35, kcal: 18, p: 3.8, l: 0.1, g: 0.2 },
      { name: 'Champignons de Paris', grams: 120, kcal: 26, p: 3.4, l: 0.4, g: 2.3 },
      { name: 'Épinards (cuits ou frais)', grams: 150, kcal: 35, p: 4.4, l: 0.6, g: 2.1 },
      { name: 'Huile d\'olive', grams: 5, kcal: 44, p: 0.0, l: 5.0, g: 0.0 }
    ]
  },
  {
    mealType: 'diner',
    title: 'Crevettes sautées, courgettes & lentilles',
    desc: '140g crevettes, 200g courgettes, 100g lentilles cuites, 5g huile d\'olive',
    kcal: 326, p: 41, l: 7, g: 22,
    items: [
      { name: 'Crevettes roses (décortiquées)', grams: 140, kcal: 132, p: 29.4, l: 1.4, g: 0.3 },
      { name: 'Courgette (cuite ou crue)', grams: 200, kcal: 34, p: 2.4, l: 0.6, g: 4.8 },
      { name: 'Lentilles (cuites)', grams: 100, kcal: 116, p: 9.0, l: 0.4, g: 16.5 },
      { name: 'Huile d\'olive', grams: 5, kcal: 44, p: 0.0, l: 5.0, g: 0.0 }
    ]
  },
  {
    mealType: 'diner',
    title: 'Velouté de légumes, jambon blanc & cottage cheese',
    desc: '250ml velouté légumes, 2 tranches jambon blanc (80g), 100g cottage cheese',
    kcal: 283, p: 31, l: 9, g: 17,
    items: [
      { name: 'Soupe / Velouté de légumes', grams: 250, kcal: 95, p: 2.8, l: 3.0, g: 13.0 },
      { name: 'Jambon blanc dégraissé', grams: 80, kcal: 90, p: 16.8, l: 2.0, g: 0.8 },
      { name: 'Cottage cheese', grams: 100, kcal: 98, p: 11.5, l: 4.3, g: 3.2 }
    ]
  },
  // Collations
  {
    mealType: 'collation',
    title: 'Skyr & pomme croquante',
    desc: '1 pot de Skyr 0% (140g) + 1 pomme (150g)',
    kcal: 168, p: 14, l: 1, g: 24,
    items: [
      { name: 'Skyr nature 0%', grams: 140, kcal: 87, p: 14.0, l: 0.3, g: 5.6 },
      { name: 'Pomme', grams: 150, kcal: 81, p: 0.5, l: 0.3, g: 18.0 }
    ]
  },
  {
    mealType: 'collation',
    title: 'Poignée d\'amandes & carré chocolat noir',
    desc: '15g d\'amandes + 1 carré de chocolat noir 70% (10g)',
    kcal: 146, p: 4, l: 12, g: 5,
    items: [
      { name: 'Amandes nature', grams: 15, kcal: 89, p: 3.2, l: 7.7, g: 1.4 },
      { name: 'Chocolat noir 70%', grams: 10, kcal: 57, p: 0.8, l: 4.1, g: 3.4 }
    ]
  },
  {
    mealType: 'collation',
    title: 'Fromage blanc 0% & kiwi',
    desc: '150g de fromage blanc 0% + 1 kiwi (75g)',
    kcal: 116, p: 12, l: 1, g: 14,
    items: [
      { name: 'Fromage blanc 0% MG', grams: 150, kcal: 71, p: 11.3, l: 0.3, g: 5.7 },
      { name: 'Kiwi', grams: 75, kcal: 45, p: 0.8, l: 0.4, g: 8.6 }
    ]
  }
];
