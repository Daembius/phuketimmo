# Refactoring Documentation

## 📁 Nouvelle Structure du Code

### Types (`src/types/`)
- **Property.ts** - Types TypeScript partagés pour toute l'application
  - `Property` - Interface complète d'une propriété
  - `PropertyFormData` - Données du formulaire
  - `User` - Interface utilisateur
  - `BilingualText`, `PropertyPrice`, etc.

### Configuration (`src/config/`)
- **api.ts** - Configuration centralisée des URLs API
  - `API_BASE_URL` - URL de base (localhost en dev, production URL en prod)
  - `API_ENDPOINTS` - Tous les endpoints API
  - `getApiUrl()` - Helper pour construire les URLs
  - `getImageUrl()` - Helper pour les URLs d'images

### Services (`src/services/`)
- **api.ts** - Instance Axios configurée
  - Intercepteur de requêtes (ajoute le token automatiquement)
  - Intercepteur de réponses (gère l'expiration du token)
  - `uploadFile()` - Upload de fichiers

- **propertyService.ts** - Service CRUD pour les propriétés
  - `getAll()` - Récupérer toutes les propriétés
  - `getById()` - Récupérer une propriété
  - `create()` - Créer une propriété
  - `update()` - Modifier une propriété
  - `delete()` - Supprimer une propriété

- **authService.ts** - Service d'authentification
  - `login()` - Connexion
  - `logout()` - Déconnexion
  - `getCurrentUser()` - Utilisateur actuel
  - `isAuthenticated()` - Vérifier l'authentification

### Hooks (`src/hooks/`)
- **useProperties.ts** - Hook pour charger plusieurs propriétés
  - Retourne: `{ properties, loading, error, refetch }`
  - Accepte des filtres optionnels

- **useProperty.ts** - Hook pour charger une propriété
  - Retourne: `{ property, loading, error, refetch }`
  - Accepte un ID de propriété

### Utilitaires (`src/utils/`)
- **propertyUtils.ts** - Fonctions utilitaires
  - `getBilingualText()` - Obtenir le texte dans la langue actuelle
  - `getPropertyTitle()` - Titre de la propriété
  - `getPropertyDescription()` - Description de la propriété
  - `formatPrice()` - Formater le prix avec devise
  - `getLeafletCoordinates()` - Coordonnées pour Leaflet
  - `getMainImage()` - Image principale

## 🔄 Changements Majeurs

### Avant
```typescript
// Duplication de code partout
const response = await axios.get('http://localhost:5000/api/properties');
const token = localStorage.getItem('token');
const title = i18n.language === 'fr' ? property.title.fr : property.title.en;
```

### Après
```typescript
// Code réutilisable et centralisé
import { propertyService } from '../services/propertyService';
import { useProperties } from '../hooks/useProperties';
import { getPropertyTitle } from '../utils/propertyUtils';

const { properties, loading } = useProperties(filters);
const title = getPropertyTitle(property, i18n.language);
```

## ✅ Avantages

1. **DRY (Don't Repeat Yourself)** - Pas de duplication
2. **Maintenabilité** - Facile à modifier
3. **Testabilité** - Services et hooks isolés
4. **Type Safety** - Types partagés
5. **Production Ready** - Configuration centralisée

## 🚀 Pour la Production

Changez simplement la variable d'environnement :

```bash
# .env.production
REACT_APP_API_URL=https://api.phuketimmo.com
```

Tout le reste fonctionne automatiquement !

## 📝 Lint Errors Corrigés

- ✅ Imports non utilisés supprimés
- ✅ Dépendances useEffect corrigées
- ✅ Types TypeScript cohérents
- ✅ Code propre et sans warnings
