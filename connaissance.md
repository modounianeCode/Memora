# MEMORA — Journal de développement et connaissances

**Projet :** Memora  
**Type :** Application personnelle d'aide à l'apprentissage  
**Frontend :** React + Vite  
**Backend :** Laravel 13  
**Base de données :** MySQL 8  
**Langue de l'interface :** Anglais  
**Budget IA :** 0 FCFA  
**Environnement :** Ubuntu Linux

---

# 1. Présentation du projet

## 1.1 Qu'est-ce que Memora ?

Memora est une application personnelle destinée à améliorer mon apprentissage et mon organisation dans les études.

L'objectif est de pouvoir importer mes cours et de laisser l'application analyser leur contenu pour générer automatiquement plusieurs supports pédagogiques.

Les principales fonctionnalités prévues sont :

- Résumés de cours.
- Flashcards pour mémoriser les notions importantes.
- Must Know : les connaissances essentielles à retenir.
- Examens et exercices pour évaluer mes connaissances.
- Tuteur IA pour m'expliquer les concepts difficiles.
- Planificateur de révisions.
- Suivi de ma progression et de ma maîtrise des matières.
- Historique de mes activités d'apprentissage.

Memora est une application personnelle. Elle n'est pas conçue comme un SaaS destiné à plusieurs clients.

## 1.2 Architecture technique

Nous avons choisi une architecture séparant le frontend, le backend et la base de données.

| Partie | Technologie | Rôle |
|---|---|---|
| Frontend | React | Interface utilisateur |
| Outil frontend | Vite | Création et développement du frontend |
| Style | Tailwind CSS | Mise en forme de l'interface |
| Icônes | Lucide React | Icônes de l'application |
| Backend | Laravel | Logique métier et API |
| Langage backend | PHP | Exécution du backend |
| Base de données | MySQL | Stockage des informations |
| Gestionnaire PHP | Composer | Installation des dépendances |
| Versionnement | Git | Historique du code |
| Hébergement du code | GitHub | Sauvegarde du projet |

L'architecture générale :

```text
                    MEMORA
                       |
          +------------+------------+
          |                         |
       FRONTEND                   BACKEND
       React                      Laravel
       Vite                       PHP
          |                         |
          |      Requêtes HTTP      |
          +-------------------------+
                       |
                    MySQL
                  Database
```

Le frontend affiche les informations à l'utilisateur.

Le backend reçoit les demandes du frontend, applique les règles de l'application et communique avec la base de données.

MySQL conserve les données de manière persistante.

---

# 2. Organisation du projet

Le projet est situé dans :

```bash
~/Projects/Memora
```

Sa structure actuelle est :

```text
Memora/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── public/
│   ├── resources/
│   ├── routes/
│   ├── storage/
│   ├── tests/
│   ├── vendor/
│   ├── .env
│   ├── artisan
│   └── composer.json
│
└── .git/
```

### Pourquoi séparer frontend et backend ?

Cette séparation permet de travailler indépendamment sur les deux parties.

Par exemple :

- React s'occupe de l'affichage.
- Laravel s'occupe des traitements et des données.
- MySQL s'occupe de la conservation des informations.

Cette organisation facilite également la maintenance et les évolutions futures.

---

# 3. Préparation de l'environnement de développement

Avant de commencer à programmer, nous avons vérifié les outils nécessaires.

## 3.1 Node.js et npm

Commandes utilisées :

```bash
node --version
npm --version
```

Versions obtenues :

```text
Node.js: v22.23.4
npm: 10.9.9
```

### À quoi servent-ils ?

**Node.js**

Node.js permet d'exécuter JavaScript en dehors du navigateur.

Dans notre projet, il permet notamment de faire fonctionner les outils de développement React et Vite.

**npm**

npm signifie Node Package Manager.

Il permet d'installer et de gérer les bibliothèques JavaScript utilisées dans notre projet.

Exemple :

```bash
npm install lucide-react
```

Cette commande installe la bibliothèque Lucide React.

## 3.2 PHP

Commande utilisée :

```bash
php --version
```

Version obtenue :

```text
PHP 8.3.6
```

### Pourquoi PHP ?

Laravel est un framework PHP.

PHP exécutera la logique métier de Memora, notamment :

- La gestion des cours.
- La gestion des matières.
- La communication avec MySQL.
- Les opérations de création, modification et suppression.
- Les réponses aux requêtes API.

## 3.3 Composer

Commande utilisée :

```bash
composer --version
```

Résultat :

```text
Composer version 2.7.1
```

### Pourquoi Composer ?

Composer est le gestionnaire de dépendances de PHP.

Il permet d'installer les bibliothèques et les frameworks nécessaires à une application PHP.

Par exemple, nous l'avons utilisé pour installer Laravel :

```bash
composer create-project laravel/laravel backend
```

Composer a téléchargé Laravel et ses dépendances dans le dossier `backend`.

## 3.4 Git

Commande utilisée :

```bash
git --version
```

Git permet de conserver l'historique des modifications du projet.

Nous avons initialisé Git à la racine de Memora et créé notre premier commit.

Commande utilisée :

```bash
git init
```

Puis :

```bash
git add .
git commit -m "Build initial Memora dashboard"
```

Premier commit :

```text
397e74e
```

Le code a ensuite été envoyé sur un dépôt GitHub privé.

### Pourquoi Git est important ?

Git permet de :

- Conserver l'historique du développement.
- Retrouver une ancienne version du code.
- Identifier les modifications.
- Travailler sur différentes fonctionnalités.
- Sauvegarder le projet sur GitHub.

Attention : les mots de passe, clés API et fichiers `.env` contenant des secrets ne doivent jamais être envoyés sur GitHub.

---

# 4. Création du frontend React

## 4.1 Création du projet

Nous étions dans :

```bash
cd ~/Projects/Memora
```

Commande utilisée :

```bash
npm create vite@latest frontend -- --template react
```

Cette commande a créé un projet React avec Vite dans le dossier `frontend`.

Ensuite :

```bash
cd frontend
npm install
```

### Explication

- `npm create vite@latest` : utilise l'outil Vite pour créer un projet.
- `frontend` : nom du dossier.
- `--template react` : indique que nous voulons utiliser React.
- `npm install` : installe les dépendances du projet.

## 4.2 Démarrer le frontend

Commande :

```bash
npm run dev
```

Adresse locale :

```text
http://localhost:5173/
```

Vite démarre un serveur de développement qui permet de visualiser les modifications du frontend dans le navigateur.

## 4.3 Installation de Tailwind CSS

Nous avons choisi Tailwind CSS pour styliser l'interface.

Installation :

```bash
npm install tailwindcss @tailwindcss/vite
```

Nous avons ensuite modifié `vite.config.js` :

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

Dans `src/index.css`, nous avons remplacé le contenu par :

```css
@import "tailwindcss";
```

### Pourquoi Tailwind CSS ?

Tailwind permet d'appliquer directement des classes CSS dans les composants React.

Exemple :

```jsx
<h1 className="text-2xl font-bold text-blue-600">
  Welcome to Memora
</h1>
```

Ici :

- `text-2xl` : définit une taille de texte importante.
- `font-bold` : applique une graisse de texte épaisse.
- `text-blue-600` : applique une couleur bleue.

Nous utilisons Tailwind CSS version 4.

## 4.4 Installation de Lucide React

Commande :

```bash
npm install lucide-react
```

Cette bibliothèque fournit des icônes utilisables directement dans React.

Exemple :

```jsx
import { BookOpen } from 'lucide-react'

function Example() {
  return <BookOpen size={24} />
}
```

## 4.5 Premier dashboard

Nous avons remplacé le contenu de `src/App.jsx` par une première version du dashboard Memora.

Cette première interface contient :

- Une sidebar.
- Une navigation organisée par catégories.
- Un header.
- Un message de bienvenue.
- Des cartes statistiques.
- Un objectif d'étude quotidien.
- Une section des cours récents.
- Une section des activités à venir.

Nous avons également créé un composant réutilisable `StatCard`.

### Qu'est-ce qu'un composant React ?

Un composant est une partie indépendante de l'interface utilisateur.

Par exemple, au lieu de répéter plusieurs fois le code d'une carte statistique, nous pouvons créer un seul composant et lui transmettre différentes données.

Exemple simplifié :

```jsx
function StatCard({ title, value }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  )
}
```

Utilisation :

```jsx
<StatCard title="Study Time" value="5h 30m" />

<StatCard title="Lessons Completed" value="12" />
```

Les valeurs changent, mais la structure reste identique.

C'est le principe de la réutilisation des composants.

---

# 5. Installation et préparation de PHP pour Laravel

Nous avons vérifié les extensions PHP avec :

```bash
php -m
```

Cette commande affiche les extensions disponibles dans PHP.

Nous avons notamment identifié les extensions suivantes :

| Extension | Rôle |
|---|---|
| openssl | Chiffrement et sécurité |
| pdo | Interface de connexion aux bases de données |
| pdo_mysql | Connexion PDO à MySQL |
| mbstring | Manipulation des chaînes de caractères |
| tokenizer | Analyse des éléments du code PHP |
| xml | Traitement des documents XML |
| ctype | Vérification des caractères |
| curl | Requêtes HTTP |
| fileinfo | Identification des fichiers |
| zip | Gestion des archives |

Nous avons vérifié que les extensions MySQL étaient disponibles.

Commande :

```bash
php -m | grep -E 'pdo_mysql|mysqli|mysqlnd'
```

Résultat :

```text
mysqli
mysqlnd
pdo_mysql
```

Les trois extensions sont présentes.

### Pourquoi pdo_mysql ?

Laravel utilise PDO pour communiquer avec les bases de données.

L'extension `pdo_mysql` permet à PHP d'utiliser PDO avec MySQL.

Sans cette extension, Laravel ne pourrait pas utiliser correctement notre base MySQL.

---

# 6. Installation et démarrage de MySQL

## 6.1 Vérifier MySQL

Commande :

```bash
mysql --version
```

Résultat :

```text
mysql Ver 8.0.46
```

Cela confirme la présence du client MySQL.

Attention : le client MySQL et le serveur MySQL sont deux éléments différents.

Le client permet d'envoyer des commandes.

Le serveur stocke et traite les données.

## 6.2 Vérifier le serveur

Commande :

```bash
sudo systemctl status mysql --no-pager
```

Au premier contrôle, le serveur était arrêté :

```text
Active: inactive (dead)
```

Nous avons démarré le serveur :

```bash
sudo systemctl start mysql
```

Puis vérifié son état :

```bash
sudo systemctl status mysql --no-pager
```

Résultat :

```text
Active: active (running)
Status: "Server is operational"
```

Le serveur MySQL était alors opérationnel.

### Comprendre systemctl

`systemctl` permet de gérer les services Linux.

Les commandes principales :

```bash
sudo systemctl start mysql
```

Démarre MySQL.

```bash
sudo systemctl stop mysql
```

Arrête MySQL.

```bash
sudo systemctl restart mysql
```

Redémarre MySQL.

```bash
sudo systemctl status mysql
```

Affiche son état.

```bash
sudo systemctl enable mysql
```

Configure le démarrage automatique du service au démarrage du système.

**Important :** le serveur a bien été démarré, mais son activation permanente n'a pas encore été confirmée. La sortie précédente indiquait `disabled`.

## 6.3 Tester MySQL

Commande :

```bash
sudo mysql -e "SELECT VERSION();"
```

Résultat :

```text
8.0.46-0ubuntu0.24.04.4
```

Cette commande exécute une requête SQL directement depuis le terminal.

La requête :

```sql
SELECT VERSION();
```

demande à MySQL de retourner sa version.

Le résultat confirme que le serveur répond correctement.

---

# 7. Création du backend Laravel

## 7.1 Création du projet

Nous étions à la racine de Memora :

```bash
cd ~/Projects/Memora
```

Commande utilisée :

```bash
composer create-project laravel/laravel backend
```

Cette commande a créé une application Laravel dans le dossier `backend`.

### Comprendre la commande

- `composer` : gestionnaire de dépendances PHP.
- `create-project` : crée un nouveau projet.
- `laravel/laravel` : application de départ officielle de Laravel.
- `backend` : dossier de destination.

## 7.2 Vérifier Laravel

Nous sommes entrés dans le backend :

```bash
cd backend
```

Puis :

```bash
php artisan --version
```

Résultat :

```text
Laravel Framework 13.42.0
```

Laravel 13.42.0 est donc installé.

## 7.3 Qu'est-ce que Laravel ?

Laravel est un framework PHP.

Un framework fournit une structure et des outils pour développer une application sans devoir tout construire depuis zéro.

Laravel nous apporte notamment :

- Le routage.
- Les contrôleurs.
- Les modèles.
- Les migrations.
- L'authentification.
- La validation.
- La communication avec les bases de données.
- La création d'API.

## 7.4 Comprendre Artisan

Artisan est l'interface en ligne de commande de Laravel.

Exemple :

```bash
php artisan --version
```

Affiche la version de Laravel.

```bash
php artisan migrate
```

Exécute les migrations.

```bash
php artisan route:list
```

Affiche les routes enregistrées.

```bash
php artisan serve
```

Démarre le serveur de développement.

Artisan nous permettra d'effectuer de nombreuses opérations pendant le développement.

---

# 8. Création de la base de données Memora

## 8.1 Accéder à MySQL

Commande :

```bash
sudo mysql
```

Cette commande ouvre le terminal interactif de MySQL.

Nous pouvons alors écrire des requêtes SQL.

## 8.2 Créer la base de données

Commande exécutée :

```sql
CREATE DATABASE memora
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

### Explication

`CREATE DATABASE` crée une nouvelle base de données.

`memora` est son nom.

`CHARACTER SET utf8mb4` permet de gérer correctement les caractères Unicode, notamment les accents et les caractères de différentes langues.

`COLLATE utf8mb4_unicode_ci` définit les règles de comparaison et de tri des textes.

Pour quitter MySQL :

```sql
EXIT;
```

---

# 9. Configuration de Laravel avec MySQL

Laravel utilise un fichier appelé `.env`.

Ce fichier contient les paramètres de configuration propres à notre environnement.

Il se trouve à la racine du backend :

```text
backend/.env
```

Nous avons configuré la connexion à MySQL avec les paramètres suivants :

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=memora
DB_USERNAME=memora_user
DB_PASSWORD=MON_MOT_DE_PASSE
```

**Important :** `MON_MOT_DE_PASSE` est un emplacement réservé. Il faut utiliser le mot de passe réel configuré localement, sans le partager ni le publier sur GitHub.

### Explication des paramètres

| Paramètre | Signification |
|---|---|
| DB_CONNECTION | Type de base de données |
| DB_HOST | Adresse du serveur |
| DB_PORT | Port de connexion |
| DB_DATABASE | Nom de la base |
| DB_USERNAME | Nom de l'utilisateur MySQL |
| DB_PASSWORD | Mot de passe MySQL |

`127.0.0.1` signifie que le serveur MySQL fonctionne sur notre propre ordinateur.

`3306` est le port MySQL par défaut.

## 9.1 Premier problème rencontré

Lors du premier test, nous avons obtenu :

```text
SQLSTATE[HY000] [1698]
Access denied for user 'root'@'localhost'
```

### Pourquoi ?

Sur Ubuntu, le compte administrateur `root` de MySQL utilise souvent une méthode d'authentification liée au système.

Il peut fonctionner avec :

```bash
sudo mysql
```

mais refuser une connexion classique provenant de Laravel.

### Solution adoptée

Nous avons créé un utilisateur spécifique pour Memora :

```sql
CREATE USER 'memora_user'@'127.0.0.1'
IDENTIFIED BY 'MON_MOT_DE_PASSE';
```

Puis nous lui avons accordé les permissions nécessaires :

```sql
GRANT ALL PRIVILEGES ON memora.*
TO 'memora_user'@'127.0.0.1';
```

Cette approche est préférable à l'utilisation du compte administrateur `root`.

### Pourquoi créer un utilisateur dédié ?

Une application ne devrait pas utiliser le compte administrateur de la base de données.

Un utilisateur spécifique limite les accès de l'application à sa propre base.

Cela améliore la sécurité et facilite la gestion des permissions.

## 9.2 Vider le cache de configuration

Après avoir modifié `.env`, nous avons exécuté :

```bash
php artisan config:clear
```

Cette commande efface le cache de configuration de Laravel.

Elle permet à Laravel de relire les nouvelles valeurs de configuration.

---

# 10. Comprendre les migrations Laravel

Après avoir configuré la connexion MySQL, nous avons exécuté :

```bash
php artisan migrate
```

Résultat :

```text
Preparing database.

Creating migration table ................ DONE

Running migrations.

create_users_table ...................... DONE
create_cache_table ...................... DONE
create_jobs_table ....................... DONE
```

### Qu'est-ce qu'une migration ?

Une migration est un fichier PHP qui décrit une modification de la structure de la base de données.

Par exemple, nous pouvons créer une table `subjects` pour stocker les matières de Memora.

Au lieu de créer manuellement cette table dans MySQL, nous écrivons une migration Laravel.

Laravel exécutera ensuite cette migration pour créer la table.

### Pourquoi les migrations sont-elles importantes ?

Elles permettent de :

- Versionner la structure de la base de données.
- Reproduire la même structure sur plusieurs environnements.
- Ajouter de nouvelles tables.
- Modifier des colonnes.
- Garder une trace des modifications.

Les premières migrations ont créé trois tables :

| Table | Rôle |
|---|---|
| users | Utilisateurs |
| cache | Gestion du cache |
| jobs | Gestion des tâches en arrière-plan |

Nous n'avons pas encore développé les fonctionnalités utilisant ces tables.

---

# 11. Installation de Laravel Sanctum

Nous avons ensuite installé le système de gestion des jetons d'authentification.

Commande :

```bash
php artisan install:api
```

### Qu'est-ce que Sanctum ?

Laravel Sanctum est un outil permettant de gérer l'authentification des applications et des API Laravel.

Dans Memora, il pourra notamment servir à sécuriser les routes nécessitant une authentification.

L'installation a effectué plusieurs opérations :

1. Installation du package `laravel/sanctum`.
2. Création du fichier `routes/api.php`.
3. Publication d'une nouvelle migration.
4. Exécution de cette migration.

Version installée :

```text
laravel/sanctum v4.4.0
```

La migration créée :

```text
2026_11_10_175421_create_personal_access_tokens_table
```

Cette migration a créé la table :

```text
personal_access_tokens
```

Cette table permettra de stocker les jetons d'accès utilisés par Sanctum.

### Le message concernant HasApiTokens

À la fin de l'installation, Laravel a affiché :

```text
Please add the [Laravel\Sanctum\HasApiTokens]
trait to your User model.
```

Cela signifie qu'une modification sera nécessaire dans le modèle `User` lorsque nous configurerons l'authentification par jetons.

Nous n'avons pas encore effectué cette modification.

---

# 12. Comprendre les routes Laravel

Dans Laravel, les routes définissent les adresses auxquelles notre application peut répondre.

Nous avons consulté le dossier :

```bash
ls routes
```

Au départ, nous avions :

```text
console.php
web.php
```

### web.php

Ce fichier contient les routes destinées aux requêtes web classiques.

### console.php

Ce fichier permet de définir des commandes personnalisées utilisables avec Artisan.

### api.php

Ce fichier contient les routes de notre API.

Il a été créé lorsque nous avons exécuté :

```bash
php artisan install:api
```

Notre dossier contient maintenant :

```text
routes/
├── api.php
├── console.php
└── web.php
```

---

# 13. Création de notre première route API

Nous avons ouvert le fichier :

```bash
code routes/api.php
```

Son contenu est maintenant :

```php
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'success' => true,
        'message' => 'Memora API is running!',
        'app' => 'Memora',
        'version' => '1.0.0',
    ]);
});

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
```

## 13.1 Comprendre la route health

La partie principale :

```php
Route::get('/health', function () {
```

`Route` permet de définir une route Laravel.

`get` indique que nous utilisons la méthode HTTP GET.

`/health` est le chemin de notre route.

`function` contient le code exécuté lorsque cette route est appelée.

## 13.2 Comprendre la réponse JSON

```php
return response()->json([
    'success' => true,
    'message' => 'Memora API is running!',
    'app' => 'Memora',
    'version' => '1.0.0',
]);
```

Laravel renvoie une réponse au format JSON.

JSON signifie JavaScript Object Notation.

C'est un format couramment utilisé pour échanger des données entre un frontend et un backend.

La réponse contient quatre informations :

- `success` : indique si l'opération a réussi.
- `message` : message de confirmation.
- `app` : nom de l'application.
- `version` : version déclarée de notre API.

## 13.3 Comprendre la route user

```php
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
```

Cette route permet de récupérer les informations de l'utilisateur authentifié.

`Request` représente la requête HTTP reçue par Laravel.

`$request->user()` récupère l'utilisateur associé à cette requête.

`middleware('auth:sanctum')` protège la route avec le système d'authentification Sanctum.

Elle ne sera donc pas accessible sans authentification valide.

---

# 14. Vérifier les routes de l'API

Commande exécutée :

```bash
php artisan route:list --path=api
```

Résultat :

```text
GET|HEAD  api/health
GET|HEAD  api/user

Showing [2] routes.
```

Cela confirme que Laravel a bien enregistré nos deux routes.

### Comprendre GET et HEAD

GET permet de demander des informations au serveur.

HEAD permet d'obtenir les informations de la réponse sans récupérer son corps complet.

Laravel associe automatiquement ces deux méthodes à notre route GET dans cette liste.

---

# 15. Démarrer le serveur Laravel

Pour démarrer le backend en mode développement :

```bash
php artisan serve
```

Laravel démarre normalement sur :

```text
http://127.0.0.1:8000
```

Le terminal doit rester ouvert pendant que le serveur fonctionne.

Pour arrêter le serveur :

```text
Ctrl + C
```

### Différence entre les deux serveurs

Notre frontend utilise :

```text
http://localhost:5173
```

Notre backend utilise :

```text
http://127.0.0.1:8000
```

Ce sont deux serveurs indépendants.

Ils communiquent grâce aux requêtes HTTP.

---

# 16. Premier test réussi de l'API

Nous avons ouvert cette adresse dans le navigateur :

```text
http://127.0.0.1:8000/api/health
```

Résultat obtenu :

```json
{
    "success": true,
    "message": "Memora API is running!",
    "app": "Memora",
    "version": "1.0.0"
}
```

### Que signifie ce résultat ?

Il confirme que :

1. Le serveur Laravel fonctionne.
2. Le fichier `routes/api.php` est correctement configuré.
3. La route `/api/health` est accessible.
4. Laravel sait produire une réponse JSON.
5. Notre première API répond correctement aux requêtes HTTP.

**C'est notre premier endpoint fonctionnel de Memora !**

---

# 17. Notions importantes à retenir

Voici les notions techniques découvertes pendant cette première phase.

| Notion | Définition |
|---|---|
| Frontend | Partie visible et interactive d'une application |
| Backend | Partie qui traite les données et applique les règles métier |
| Framework | Ensemble d'outils et de conventions pour développer une application |
| Dépendance | Bibliothèque ou package utilisé par un projet |
| API | Interface permettant à deux applications de communiquer |
| Route | Adresse à laquelle le serveur répond |
| HTTP | Protocole de communication entre client et serveur |
| JSON | Format d'échange de données |
| Base de données | Système permettant de stocker des informations |
| Migration | Fichier décrivant une modification de la structure de la base |
| Middleware | Couche qui intervient pendant le traitement d'une requête |
| Authentification | Vérification de l'identité d'un utilisateur |
| Artisan | Interface de commande de Laravel |
| Composer | Gestionnaire de dépendances PHP |
| npm | Gestionnaire de dépendances JavaScript |

---

# 18. État actuel du projet

Au moment de cette étape :

| Élément | État |
|---|---|
| Dossier principal Memora | Terminé |
| Dépôt Git initialisé | Terminé |
| Premier commit | Terminé |
| Sauvegarde GitHub | Effectuée |
| Projet React | Créé |
| Vite | Fonctionnel |
| Tailwind CSS | Installé |
| Lucide React | Installé |
| Premier dashboard | Créé |
| PHP 8.3 | Installé |
| Extensions PHP nécessaires | Installées |
| Composer | Installé |
| MySQL Server | Démarré et opérationnel |
| Base de données memora | Créée |
| Utilisateur MySQL memora_user | Créé |
| Laravel 13.42.0 | Installé |
| Connexion Laravel/MySQL | Fonctionnelle |
| Migrations initiales | Exécutées |
| Laravel Sanctum | Installé |
| Routes API | Créées |
| Route GET /api/health | Fonctionnelle |
| Test API dans le navigateur | Réussi |

---

# 19. Prochaine étape du développement

Nous avons terminé la préparation de l'environnement et la vérification du backend.

La prochaine étape sera de faire communiquer réellement React et Laravel.

Objectif :

1. Créer un petit service API dans React.
2. Envoyer une requête HTTP vers Laravel.
3. Récupérer la réponse JSON de `/api/health`.
4. Afficher le résultat dans le dashboard React.
5. Comprendre comment fonctionne la communication frontend/backend.

Ensuite, nous commencerons à construire les véritables fonctionnalités de Memora.

Quelques fonctionnalités à développer progressivement :

- Gestion des années académiques.
- Gestion des matières.
- Gestion des cours.
- Importation de documents.
- Génération des résumés.
- Création des flashcards.
- Génération des examens.
- Suivi de la progression.

---

# 20. Commandes utiles pour reprendre le travail

## Aller dans le projet

```bash
cd ~/Projects/Memora
```

## Démarrer le frontend

```bash
cd ~/Projects/Memora/frontend
npm run dev
```

Frontend :

```text
http://localhost:5173
```

## Démarrer le backend

Dans un autre terminal :

```bash
cd ~/Projects/Memora/backend
php artisan serve
```

Backend :

```text
http://127.0.0.1:8000
```

API de test :

```text
http://127.0.0.1:8000/api/health
```

## Démarrer MySQL si nécessaire

```bash
sudo systemctl start mysql
```

Vérifier son état :

```bash
sudo systemctl status mysql --no-pager
```

## Afficher les routes Laravel

```bash
cd ~/Projects/Memora/backend
php artisan route:list
```

## Afficher les migrations

```bash
php artisan migrate:status
```

## Vérifier la version de Laravel

```bash
php artisan --version
```

---

# Conclusion

Nous avons construit les premières fondations techniques de Memora.

Nous sommes partis d'un dossier vide et nous avons progressivement :

- Préparé notre environnement Ubuntu.
- Créé le frontend React.
- Construit un premier dashboard.
- Installé Laravel.
- Préparé MySQL.
- Connecté Laravel à la base de données.
- Installé Sanctum.
- Créé notre première API.
- Testé avec succès la communication HTTP avec Laravel.

La prochaine phase ne consistera plus seulement à préparer l'environnement : nous commencerons à développer les fonctionnalités réelles de Memora.

**Principe de travail : comprendre chaque étape, écrire le code, tester, corriger et seulement ensuite passer à la suite.**