# Changelog - Version 1.1.0

**Date** : 05 Janvier 2026

## 🎨 Modifications de Design

### ✅ Changements Implémentés

1. **❌ Suppression du banner réseaux sociaux**
   - Retrait du banner "Social Proof" en haut de page
   - Les liens vers Instagram, TikTok, YouTube restent disponibles en bas de page

2. **🎁 Ajout d'une section Promotions**
   - Nouveau banner promotionnel en haut de page :
     - 🏷️ **-20%** sur la première séance
     - 🎁 **Offre spéciale** Pack 5 séances
     - ⭐ **Gratuit** Évaluation complète
   - Style moderne avec icônes et hover effects
   - Traductions disponibles en FR, AR, Darija, EN

3. **✏️ Modification du sous-titre**
   - Ancien : "PNL • Hypnose • Thérapie Systémique"
   - **Nouveau** : "معالج نفسي وكوتش • Thérapeute & Coach"
   - Simplifié et plus clair pour les utilisateurs

4. **🎨 Suppression de la couleur mauve**
   - Remplacement de `#A78BFA` (purple) par `#14B8A6` (teal)
   - Nouvelle variable CSS : `--color-teal: #14B8A6`
   - Appliqué sur :
     - Path card "Évaluation Complète"
     - Tier card Premium
     - Badge "Populaire"
     - About card (1er élément)
     - Boutons premium
     - QCM progress bar
     - Dashboard cards
     - Executive features

## 📁 Fichiers Modifiés

### HTML
- `index.html`
  - Remplacement social-proof-banner par promotions-banner
  - Mise à jour subtitle dans le header

### CSS
- `css/style.css`
  - Ajout styles `.promotions-banner`, `.promotions-content`, `.promo-item`
  - Mise à jour palette de couleurs (suppression purple, ajout teal)
  - Remplacement toutes références purple → teal
  
- `css/qcm.css`
  - Progress bar : purple → teal
  
- `css/booking-dashboard.css`
  - Dashboard cards et badges : purple → teal
  
- `css/executive.css`
  - Features highlights : purple → teal

### JavaScript
- `js/translations.js`
  - Mise à jour subtitle pour FR, AR, Darija, EN
  - Ajout clés de traduction pour promotions :
    - `promo.first_session`
    - `promo.pack`
    - `promo.assessment`

### Documentation
- `README.md`
  - Mise à jour titre principal
  - Section design actualisée
  - Nouvelles couleurs documentées
  - Version 1.1.0
  
- `design-v3-preview.html`
  - Mise à jour palette de couleurs (purple → teal)
  
- `DESIGN-V3.md`
  - (Conservé pour référence historique)

## 🎨 Nouvelle Palette de Couleurs

| Couleur | Hex | Usage |
|---------|-----|-------|
| 🌿 Mint Green | #7FE5CC | Actions principales, highlights |
| 🌊 Teal | #14B8A6 | Premium tier, boutons secondaires |
| 💗 Coral | #FB8B7E | Accents chaleureux |
| 💡 Yellow | #FCD34D | Alertes, badges |
| 💙 Sky Blue | #7DD3FC | Informations |
| 🥇 Gold | #C9A55A | Premium+ tier, executive |

**Supprimé** : 💜 Purple (#A78BFA)

## 🚀 Impact Utilisateur

### Avantages
✅ **Message plus clair** : "معالج نفسي وكوتش" est direct et compréhensible  
✅ **Promotions visibles** : Offres attractives dès l'arrivée sur le site  
✅ **Design cohérent** : Palette de couleurs harmonieuse sans mauve  
✅ **Focus commercial** : Promotions remplacent les métriques sociales  

### Compatibilité
✅ **Responsive** : Toutes les modifications sont mobile-friendly  
✅ **Multilingue** : Traductions complètes pour les 4 langues  
✅ **Accessibilité** : Contraste maintenu avec la nouvelle palette  

## 📋 Tests Recommandés

- [ ] Vérifier affichage banner promotions sur mobile
- [ ] Tester hover effects sur promo-items
- [ ] Valider traductions AR/Darija pour promotions
- [ ] Confirmer que tous les boutons "premium" utilisent teal
- [ ] Vérifier cohérence visuelle sur toutes les pages

## 🔄 Migration

Aucune migration nécessaire côté utilisateur. Tous les changements sont CSS/UI uniquement.

## 👥 Contributeurs

- Design & Implementation : Nores Therapy Team

---

**Version précédente** : 1.0.0  
**Version actuelle** : 1.1.0  
**Type de release** : Minor (design updates)
