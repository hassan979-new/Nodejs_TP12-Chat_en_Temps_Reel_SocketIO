# Node.js – Chat en Temps Réel avec Socket.IO

## 📖 Description
Ce projet est une **application de chat en temps réel** construite avec **Node.js**, **Express** et **Socket.IO**.  
Il permet aux utilisateurs de rejoindre différents salons, d’envoyer des messages publics ou privés, de voir l’historique des conversations, et d’afficher des indicateurs de frappe en direct.

---

## 📂 Structure du projet
```
chat-socketio/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── index.html
│   └── js/
│       └── client.js
├── utils/
│   ├── messages.js
│   └── users.js
├── server.js
├── package.json
└── package-lock.json
```

---

## ⚙️ Fonctionnalités

### Gestion des messages
- **[Messages publics](ca://s?q=Messages_publics)** : envoyés à tous les utilisateurs d’un salon.  
- **[Messages privés](ca://s?q=Messages_privés)** : envoyés avec `@username` directement à un utilisateur.  
- **[Historique](ca://s?q=Historique_des_messages)** : conservation des 50 derniers messages par salon.  
- **[Messages système](ca://s?q=Messages_système)** : notifications de connexion/déconnexion.  

### Gestion des utilisateurs
- **[Connexion](ca://s?q=Connexion_utilisateur)** avec choix du salon (pré-défini ou personnalisé).  
- **[Liste des utilisateurs](ca://s?q=Liste_des_utilisateurs)** affichée en temps réel.  
- **[Déconnexion](ca://s?q=Déconnexion_utilisateur)** avec mise à jour automatique du salon.  

### Indicateurs de frappe
- **[Typing](ca://s?q=Indicateur_de_frappe)** : affichage en direct lorsqu’un utilisateur écrit.  
- **[Stop typing](ca://s?q=Arrêt_indicateur_de_frappe)** : disparition automatique après un délai.  

### Robustesse
- Gestion des erreurs de connexion.  
- Limitation de la taille de l’historique par salon.  
- Séparation claire entre messages stockés et non stockés (système, privés confirmés).  

---

## 🖥️ Exemple d’exécution

https://github.com/user-attachments/assets/aaadb1c6-3928-4236-aa14-08d78fb33903

---

## 💡 Concepts pratiqués
- Communication temps réel avec **Socket.IO**.  
- Gestion des salons et des utilisateurs.  
- Stockage et formatage des messages avec **moment.js**.  
- Interface dynamique avec JavaScript côté client.  
- Architecture modulaire (utils, client, serveur).  

---

## 🧑‍💻 Auteur
- 👤 **Agouram Hassan**  
- ⚙️ Développement Node.js
- 🎓 Instructor : **Mr. LACHGAR**  
- 📅 23 Mai 2026

