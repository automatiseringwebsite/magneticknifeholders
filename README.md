# 🧲 Magnethouders.com - Website

## Beschrijving
Een moderne, responsieve website voor magnetische messenhouders van hoge kwaliteit.

## Functionaliteiten

### ✅ Geïmplementeerd
- ✅ **Moderne Strak Design**
- ✅ **Responsief Layout** - Past zich aan computer, tablet en telefoon
- ✅ **Licht/Donker Thema** - Switch voor dag/nacht modus
- ✅ **Product Overzicht** - Met filters (alle, exotisch, inlands, hardhout)
- ✅ **Product Modal** - Klik op een product voor details met meerdere foto's
- ✅ **Over Ons Pagina** - Bedrijfsverhaal, waarden, team
- ✅ **Contact Pagina** - Formulier, FAQ, contactgegevens
- ✅ **Smooth Scrolling** - Navigatie met soepele scroll
- ✅ **Klantvriendelijk UI** - Modale vensters, hover effecten, animaties

### 📂 Bestandsstructuur
```
/website-magnetischephouders/
├── index.html              # Homepage met productoverzicht
├── css/
│   └── style.css          # Alle styling met CSS variabelen
├── js/
│   └── main.js            # Functionaliteit (thema, filters, modals)
├── images/                # Productfoto's (zie hieronder)
├── over-ons/
│   └── index.html          # Over ons pagina
└── contact/
    └── index.html          # Contact pagina
```

## 📷 Product Foto's

De website gebruikt placeholder iconen (📷) als productafbeeldingen. Om echte foto's toe te voegen:

1. **Maak productfoto's** van je magnetische messenhouders
2. **Naamgeving**: 
   - Zebra: `zebra-1.jpg`, `zebra-2.jpg`, `zebra-3.jpg`
   - Mango: `mango-1.jpg`, `mango-2.jpg`
   - Palmenboom: `palm-1.jpg`, `palm-2.jpg`, `palm-3.jpg`, `palm-4.jpg`
   - Walnoot: `walnut-1.jpg`, `walnut-2.jpg`
   - Amerikaans Noten: `pecan-1.jpg` tot `pecan-5.jpg`
   - Eiken: `oak-1.jpg`, `oak-2.jpg`
   - Jatoba: `jatoba-1.jpg`, `jatoba-2.jpg`, `jatoba-3.jpg`
   - Hero: `placeholder-hero.jpg`

3. **Plaats de foto's** in de `images/` map

4. **Update CSS** - Verander in `css/style.css`:
   ```css
   .product-image {
       /* Verander dit naar */
       background-size: cover;
       background-position: center;
   }
   ```

5. **Update `js/main.js`** - Voeg deze code toe aan de `renderProducts()` functie:
   ```javascript
   card.innerHTML = `
       <div class="product-image" style="background-image: url('images/${product.images[0]}');">
       </div>
       <!-- ... rest van de HTML -->
   `;
   ```

## 🎨 Producten in de Database

| ID | Product | Type | Houtsoort | Prijs |
|----|---------|------|-----------|-------|
| 1 | Zebra Messenhouders Set | Exotic | Zebra | €29.95 |
| 2 | Mango Messenhouders | Exotic | Mango | €24.95 |
| 3 | Palmenboom Classic Set | Exotic | Palmenboom | €34.95 |
| 4 | Walnoot Magneten | Inlands | Walnoot | €19.95 |
| 5 | Amerikaans Noten Collection | Inlands | Amerikaans Noten | €39.95 |
| 6 | Eiken Rustiek Set | Inlands | Eiken | €22.95 |
| 7 | Jatoba Premium Set | Hardhout | Jatoba | €44.95 |

## 🚀 Hoe Starten

1. **Open de website**: Dubbelklik op `index.html`
2. **Of upload naar hosting**: (hostinger, netlify, etc.)

## 🔧 Aanpassingen

### Producten Toevoegen
Open `js/main.js` en voeg een nieuw object toe aan de `products` array:

```javascript
{
    id: 8,
    name: "Jouw Product",
    type: "exotic", // of domestic, hardwood
    wood: "Houtsoort Naam",
    size: "5x15cm",
    price: "€XX.XX",
    description: "Beschrijving van het product",
    images: ["afbeelding-1.jpg", "afbeelding-2.jpg"],
    stock: 10
}
```

### Kleuren Aanpassen
Open `css/style.css` en wijzig de CSS variabelen aan het begin:

```css
:root {
    --accent: #jouw-kleur;      /* Hoofdkleur */
    --bg-primary: #ffffff;       /* Achtergrondkleur */
    --text-primary: #1e293b;     /* Tekstkleur */
}
```

### Thema Aanpassen
Het lichte thema is standaard. Het donkere thema wordt geactiveerd door op de 🌙 knop te klikken.

## 💻 Browser Compatibiliteit

- ✅ Chrome (nieuwste versie)
- ✅ Firefox (nieuwste versie)
- ✅ Safari (nieuwste versie)
- ✅ Edge (nieuwste versie)
- ✅ Mobiele browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 768px - 480px
- **Mobiel**: < 480px

## 📝 To-Do (Optioneel)

- [ ] Echte productfoto's toevoegen in `/images/`
- [ ] Productfotogalerij in modal met swipe functionaliteit
- [ ] Winkelwagen systeem
- [ ] Betalingsintegratie (iDEAL, PayPal)
- [ ] Klantreviews systeem
- [ ] Multitale ondersteuning (ENG, DE, FR)
- [ ] SEO optimalisatie
- [ ] Google Analytics toevoegen
- [ ] Facebook Pixel toevoegen

## 🎯 Tips voor Betere Foto's

1. **Gebruik witte of neutrale achtergrond**
2. **Goede belichting** - natuurlijk daglicht is het beste
3. **Meerdere hoeken** - maak foto's van boven, zijkant en detail
4. **Hoge resolutie** - minimaal 1920x1080 pixels
5. **Geen schaduwen** - vermijd harde schaduwen op de tekst

## 📧 Contact

Heeft u vragen? Stuur een e-mail naar info@magnethouders.com

---
© 2025 Magnethouders.com - Alle rechten voorbehouden
