// Service IA unifié : Google Gemini, OpenAI (ChatGPT) et Assistant local hors-ligne

window.AIService = (function () {
  function normalize(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildSystemPrompt(ctx) {
    const { profile, targets, todaySummary, todayMealsText, weekSummary } = ctx;
    const remKcal = Math.round(targets.kcal - todaySummary.kcal);
    const remP = Math.round(targets.p - todaySummary.p);
    const remL = Math.round(targets.l - todaySummary.l);
    const remG = Math.round(targets.g - todaySummary.g);

    return `Tu es "Équilibre", une diététicienne-nutritionniste IA bienveillante, claire et concrète, parlant français.
Profil de l'utilisatrice :
- Femme, ${profile.age} ans, ${profile.height} cm, poids actuel : ${profile.weight} kg, objectif : ${profile.goalWeight} kg (perte visée : ${(profile.startWeight - profile.goalWeight).toFixed(1)} kg).
- Activité : ${profile.activityLabel}.
- Objectif journalier : ${targets.kcal} kcal | Protéines ${targets.p}g | Lipides ${targets.l}g | Glucides ${targets.g}g.

Aujourd'hui (${ctx.dateLabel}) :
- Consommé : ${Math.round(todaySummary.kcal)} kcal | P ${Math.round(todaySummary.p)}g | L ${Math.round(todaySummary.l)}g | G ${Math.round(todaySummary.g)}g.
- Restant : ${remKcal} kcal | P ${remP}g | L ${remL}g | G ${remG}g.
- Repas enregistrés aujourd'hui :
${todayMealsText || 'Aucun repas enregistré pour le moment.'}

Résumé des 7 derniers jours :
- Jours suivis : ${weekSummary.daysLogged}/7
- Moyenne calorique : ${weekSummary.avgKcal} kcal/j (objectif ${targets.kcal} kcal/j)
- Moyenne macros : P ${weekSummary.avgP}g | L ${weekSummary.avgL}g | G ${weekSummary.avgG}g
- Évolution du poids récente : ${weekSummary.weightTrendText}

Règles de réponse :
1. Réponds de façon concise, structurée et encourageante (adaptée à un écran de téléphone).
2. Si l'utilisatrice demande les valeurs nutritionnelles d'un aliment pour une quantité donnée, donne les valeurs exactes (Calories, Protéines, Lipides, Glucides) et termine ta réponse par un bloc JSON strict dans la balise <food_card> afin qu'elle puisse l'ajouter en 1 clic à son journal :
<food_card>{"title":"Saumon grillé (150g)","mealType":"dejeuner","items":[{"name":"Saumon grillé","grams":150,"kcal":309,"p":33.2,"l":18.6,"g":0}]}</food_card>
3. Si elle demande une idée de repas par rapport à ce qu'elle a déjà mangé, propose 1 ou 2 options réalistes qui respectent son budget restant (${remKcal} kcal, ${remP}g prot, ${remL}g lip, ${remG}g gluc) et ajoute un bloc <food_card> pour l'option principale (mealType parmi : "petit-dej", "dejeuner", "diner", "collation").
4. Si elle demande un bilan hebdomadaire, analyse sa régularité, son déficit calorique, son apport en protéines et donne 2 conseils pratiques pour la semaine suivante.
5. Ne mets JAMAIS de texte ou markdown à l'intérieur de <food_card>...</food_card>, uniquement du JSON valide.`;
  }

  function parseResponseCards(rawText) {
    const cards = [];
    const cleanText = rawText.replace(/<food_card>([\s\S]*?)<\/food_card>/g, (_, jsonStr) => {
      try {
        const parsed = JSON.parse(jsonStr.trim());
        if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
          cards.push(parsed);
        }
      } catch (e) {
        // Ignore malformed card JSON
      }
      return '';
    }).trim();
    return { text: cleanText, cards };
  }

  async function callGemini(apiKey, systemPrompt, history, userMessage) {
    const contents = [];
    const recent = history.slice(-8);
    for (const msg of recent) {
      contents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      });
    }
    contents.push({ role: 'user', parts: [{ text: userMessage }] });

    const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
    let lastError = null;

    for (const model of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { temperature: 0.5, maxOutputTokens: 900 }
        })
      });

      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return parseResponseCards(text);
      } else {
        const errData = await res.json().catch(() => ({}));
        lastError = errData?.error?.message || `Erreur HTTP ${res.status}`;
        if (res.status === 400 || res.status === 401 || res.status === 403) {
          throw new Error(`Clé Gemini invalide ou refusée : ${lastError}`);
        }
      }
    }
    throw new Error(lastError || 'Impossible de joindre Gemini.');
  }

  async function callOpenAI(apiKey, systemPrompt, history, userMessage) {
    const messages = [{ role: 'system', content: systemPrompt }];
    const recent = history.slice(-8);
    for (const msg of recent) {
      messages.push({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.text
      });
    }
    messages.push({ role: 'user', content: userMessage });

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages,
        temperature: 0.5,
        max_tokens: 900
      })
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData?.error?.message || `Erreur OpenAI HTTP ${res.status}`);
    }
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content || '';
    return parseResponseCards(text);
  }

  // === ASSISTANT LOCAL HORS-LIGNE (FONCTIONNE SANS CLÉ API) ===
  function offlineAssistant(userMessage, ctx, allFoods) {
    const norm = normalize(userMessage);
    const { targets, todaySummary, weekSummary, profile } = ctx;
    const remKcal = Math.round(targets.kcal - todaySummary.kcal);
    const remP = Math.round(targets.p - todaySummary.p);
    const remL = Math.round(targets.l - todaySummary.l);
    const remG = Math.round(targets.g - todaySummary.g);

    // 1. Demande de récap hebdomadaire
    if (/(hebdo|semaine|bilan|recap|progression|resume)/.test(norm)) {
      const diff = weekSummary.avgKcal - targets.kcal;
      let statusMsg = '';
      if (weekSummary.daysLogged === 0) {
        statusMsg = `Tu n'as pas encore enregistré de repas sur les 7 derniers jours. Commence dès aujourd'hui à noter tes repas dans l'onglet **Journal** !`;
      } else if (diff <= 80 && diff >= -200) {
        statusMsg = `Très belle régularité ! Ta moyenne de **${weekSummary.avgKcal} kcal/j** est pile dans la zone idéale pour perdre tes 10 kg durablement sans fatigue.`;
      } else if (diff > 80) {
        statusMsg = `Ta moyenne est de **${weekSummary.avgKcal} kcal/j**, soit **+${diff} kcal** au-dessus de ton objectif (${targets.kcal} kcal). Astuce : allège légèrement les huiles/sauces et augmente les légumes verts au dîner.`;
      } else {
        statusMsg = `Ta moyenne est de **${weekSummary.avgKcal} kcal/j** (un peu bas par rapport à ${targets.kcal} kcal). Veille à ne pas trop restreindre pour éviter les fringales et préserver ton métabolisme.`;
      }

      const protMsg = weekSummary.daysLogged > 0
        ? (weekSummary.avgP >= targets.p * 0.85
          ? `Tes protéines sont top (**${weekSummary.avgP}g/j** en moyenne), parfait pour protéger ta masse musculaire.`
          : `Pense à monter un peu tes protéines (**${weekSummary.avgP}g/j** vs objectif ${targets.p}g) : ajoute un Skyr, des œufs ou du poisson blanc.`)
        : '';

      return {
        text: `📊 **Bilan des 7 derniers jours**\n• Jours suivis : **${weekSummary.daysLogged}/7**\n• Moyenne : **${weekSummary.avgKcal} kcal/j** (P ${weekSummary.avgP}g · L ${weekSummary.avgL}g · G ${weekSummary.avgG}g)\n• Poids : ${weekSummary.weightTrendText}\n\n${statusMsg}\n${protMsg}`,
        cards: []
      };
    }

    // 2. Demande de proposition de repas
    if (/(propose|idee|repas|diner|dejeuner|petit dej|collation|manger|soir|midi|matin|reste)/.test(norm)) {
      let targetMeal = null;
      if (/(petit|matin)/.test(norm)) targetMeal = 'petit-dej';
      else if (/(midi|dejeuner)/.test(norm)) targetMeal = 'dejeuner';
      else if (/(soir|diner)/.test(norm)) targetMeal = 'diner';
      else if (/(collation|gouter|snack)/.test(norm)) targetMeal = 'collation';

      const hour = new Date().getHours();
      if (!targetMeal) {
        if (hour < 10) targetMeal = 'petit-dej';
        else if (hour < 15) targetMeal = 'dejeuner';
        else if (hour < 18) targetMeal = 'collation';
        else targetMeal = 'diner';
      }

      const budget = Math.max(150, remKcal);
      let candidates = window.MEAL_IDEAS.filter((m) => m.mealType === targetMeal);
      if (candidates.length === 0) candidates = window.MEAL_IDEAS;

      // Trier par proximité avec le budget restant (en privilégiant ce qui ne dépasse pas)
      const sorted = [...candidates].sort((a, b) => {
        const aOver = a.kcal > budget ? (a.kcal - budget) * 2 : (budget - a.kcal);
        const bOver = b.kcal > budget ? (b.kcal - budget) * 2 : (budget - b.kcal);
        return aOver - bOver;
      });

      const best = sorted[0];
      const second = sorted[1];

      const mealLabel = {
        'petit-dej': 'petit-déjeuner',
        'dejeuner': 'déjeuner',
        'diner': 'dîner',
        'collation': 'collation'
      }[targetMeal];

      let reply = `Il te reste **${remKcal} kcal** aujourd'hui (P **${remP}g** · L **${remL}g** · G **${remG}g**).\n\nVoici une idée équilibrée pour ton **${mealLabel}** :\n\n🍽️ **${best.title}**\n${best.desc}\n→ **${best.kcal} kcal** (P ${best.p}g · L ${best.l}g · G ${best.g}g)`;

      if (second) {
        reply += `\n\nAlternative : **${second.title}** (${second.kcal} kcal · P ${second.p}g).`;
      }
      reply += `\n\nTu peux l'ajouter en 1 clic ci-dessous 👇`;

      return {
        text: reply,
        cards: [{
          title: best.title,
          mealType: targetMeal,
          items: best.items
        }]
      };
    }

    // 3. Recherche d'un aliment + quantité (ex: "150g de saumon", "2 oeufs", "combien dans 80 g de riz")
    const qtyMatch = norm.match(/(\d+(?:[.,]\d+)?)\s*(g|gr|grammes?|ml|cl|kg)?/);
    let qtyNum = qtyMatch ? parseFloat(qtyMatch[1].replace(',', '.')) : null;
    const qtyUnit = qtyMatch ? (qtyMatch[2] || '') : '';

    // Trouver le meilleur aliment correspondant
    const stopWords = new Set(['combien', 'de', 'du', 'des', 'la', 'le', 'les', 'un', 'une', 'dans', 'pour', 'calories', 'calorie', 'kcal', 'proteines', 'lipides', 'glucides', 'macros', 'macro', 'quel', 'est', 'sont', 'il', 'y', 'a', 'avec', 'g', 'gr', 'gramme', 'grammes', 'ml', 'cl', 'kg', 'et', 'en']);
    const queryWords = norm.split(' ').filter((w) => w.length > 1 && !stopWords.has(w) && !/^\d+$/.test(w));

    let bestFood = null;
    let bestScore = 0;

    for (const food of allFoods) {
      const fn = normalize(food.name);
      let score = 0;
      for (const w of queryWords) {
        if (fn === w) score += 10;
        else if (fn.includes(w)) score += 4;
        else if (w.length >= 4 && fn.includes(w.slice(0, -1))) score += 2.5; // pluriel simple
      }
      if (score > bestScore) {
        bestScore = score;
        bestFood = food;
      }
    }

    if (bestFood && bestScore >= 2.5) {
      let grams = 100;
      let labelQty = '100g';

      if (qtyNum !== null) {
        if (qtyUnit === 'kg') {
          grams = qtyNum * 1000;
          labelQty = `${qtyNum} kg`;
        } else if (qtyUnit === 'cl') {
          grams = qtyNum * 10;
          labelQty = `${qtyNum} cl`;
        } else if (qtyUnit === 'g' || qtyUnit === 'gr' || qtyUnit.startsWith('gramme') || qtyUnit === 'ml') {
          grams = qtyNum;
          labelQty = `${qtyNum}${qtyUnit === 'ml' ? 'ml' : 'g'}`;
        } else if (qtyNum <= 10 && bestFood.unitGrams) {
          // ex: "2 oeufs", "1 banane", "3 tranches de pain"
          grams = Math.round(qtyNum * bestFood.unitGrams);
          labelQty = `${qtyNum} ${bestFood.unit} (~${grams}g)`;
        } else {
          grams = qtyNum;
          labelQty = `${qtyNum}g`;
        }
      } else if (bestFood.unitGrams) {
        grams = bestFood.unitGrams;
        labelQty = `1 ${bestFood.unit} (${grams}g)`;
      }

      const ratio = grams / 100;
      const kcal = Math.round(bestFood.kcal * ratio);
      const p = +(bestFood.p * ratio).toFixed(1);
      const l = +(bestFood.l * ratio).toFixed(1);
      const g = +(bestFood.g * ratio).toFixed(1);

      const hour = new Date().getHours();
      const defaultMeal = hour < 10 ? 'petit-dej' : hour < 15 ? 'dejeuner' : hour < 18 ? 'collation' : 'diner';

      return {
        text: `🔍 **${bestFood.name}** — pour **${labelQty}** :\n• 🔥 Calories : **${kcal} kcal**\n• 🥩 Protéines : **${p} g**\n• 🥑 Lipides : **${l} g**\n• 🌾 Glucides : **${g} g**\n\n*(Mode hors-ligne basé sur la table CIQUAL. Pour des plats complexes ou recettes sur-mesure, connecte une clé gratuite Gemini dans l'onglet Profil.)*`,
        cards: [{
          title: `${bestFood.name} (${grams}g)`,
          mealType: defaultMeal,
          items: [{ name: bestFood.name, grams, kcal, p, l, g }]
        }]
      };
    }

    // 4. Réponse d'aide par défaut
    return {
      text: `Je suis en **mode Assistant intégré** (sans clé API). Voici ce que tu peux me demander tout de suite :\n\n• **Calcul d'un aliment** : *"150g de saumon"*, *"2 œufs"*, *"120g de riz basmati"*\n• **Idée de repas selon ton reste du jour** : *"Propose-moi un dîner"*, *"Idée de collation"*\n• **Bilan de ta semaine** : *"Fais mon récap hebdo"*\n\n💡 *Astuce : ajoute une clé API Google Gemini (gratuite) dans l'onglet **Profil** pour discuter librement sur n'importe quelle recette ou plat de restaurant !*`,
      cards: []
    };
  }

  async function ask(userMessage, settings, ctx, history, allFoods) {
    const provider = settings.aiProvider || 'offline';
    const apiKey = (settings.aiApiKey || '').trim();

    if (provider === 'offline' || !apiKey) {
      return offlineAssistant(userMessage, ctx, allFoods);
    }

    const systemPrompt = buildSystemPrompt(ctx);
    if (provider === 'gemini') {
      return await callGemini(apiKey, systemPrompt, history, userMessage);
    }
    if (provider === 'openai') {
      return await callOpenAI(apiKey, systemPrompt, history, userMessage);
    }
    return offlineAssistant(userMessage, ctx, allFoods);
  }

  return { ask };
})();
