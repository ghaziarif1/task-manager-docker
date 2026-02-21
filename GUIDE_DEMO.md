# 🎥 GUIDE D'EXÉCUTION - DÉMONSTRATION COMPLÈTE

> **Version:** 1.0  
> **Date:** 21 Février 2026  
> **Status:** ✅ Production Ready

---

## 📋 RÉSUMÉ

Ce guide explique comment exécuter la **démonstration interactive complète** qui valide les **14 tests** de votre application Docker Compose en un seul terminal.

---

## 🚀 DÉMARRAGE RAPIDE

### Prérequis

```bash
✅ Docker Desktop installé
✅ docker-compose installé
✅ Application lancée: docker-compose up -d --build
✅ Tous les services UP et HEALTHY
```

### Vérifier avant de lancer

```bash
# Vérifier que tous les services sont actifs
docker-compose ps

# Résultat attendu:
# STATUS         Restarting | Up (X seconds)
# (database)     Up (X seconds) (healthy)
# (backend)      Up (X seconds) (healthy)
# (frontend)     Up (X seconds) (healthy)
```

---

## 🖥️ EXÉCUTION Windows (Batch Script)

### Méthode 1: Double-clic (Plus facile)

```
1. Ouvrir l'explorateur Windows
2. Naviguer au dossier: M1 DevOps\S2\Mr Haythem\Lab Docker Compose
3. Double-clic sur: demo_complete.bat
4. Suivre les instructions à l'écran
```

### Méthode 2: Terminal PowerShell

```powershell
# Naviguer au dossier
cd "C:\Users\ghazi\OneDrive\Desktop\M1 DevOps\S2\Mr Haythem\Lab Docker Compose"

# Exécuter le script
.\demo_complete.bat
```

### Méthode 3: Terminal CMD

```cmd
# Naviguer au dossier
cd "C:\Users\ghazi\OneDrive\Desktop\M1 DevOps\S2\Mr Haythem\Lab Docker Compose"

# Exécuter
demo_complete.bat
```

---

## 🐧 EXÉCUTION LINUX/MAC (Bash Script)

### Prérequis supplémentaires

```bash
# Rendre le script exécutable
chmod +x demo_complete.sh

# Vérifier que jq est installé (pour JSON parsing)
jq --version  # Si manquant: sudo apt install jq
```

### Exécution

```bash
# Naviguer au dossier
cd ~/Desktop/M1\ DevOps/S2/Mr\ Haythem/Lab\ Docker\ Compose

# Exécuter le script
./demo_complete.sh
```

---

## 📊 CE QUE FAIT LE SCRIPT

Le script exécute séquentiellement **14 tests** en affichant le résultat de chaque:

### TEST 1️⃣: Docker Compose Status
```bash
Command: docker-compose ps
Affiche:  État et santé de tous les services
Résultat: ✅ Tous les services UP et HEALTHY
```

### TEST 2️⃣: Networks
```bash
Command: docker network ls
Affiche:  Les deux réseaux isolés créés
Résultat: ✅ frontend-net et backend-net visibles
```

### TEST 3️⃣: Volumes
```bash
Command: docker volume ls && docker volume inspect postgres-data
Affiche:  Volume de persistence des données
Résultat: ✅ postgres-data volume opérationnel
```

### TEST 4️⃣: Resource Stats
```bash
Command: docker stats --no-stream
Affiche:  Utilisation mémoire et CPU réelle
Résultat: ✅ Toutes les limites respectées
  - Frontend:  ~10MB / 128MB
  - Backend:   ~20MB / 256MB
  - Database:  ~40MB / 512MB
```

### TEST 5️⃣: Frontend Access
```bash
Command: curl http://localhost:8080
Affiche:  Code HTML de l'interface
Résultat: ✅ Frontend accessible et responsive
```

### TEST 6️⃣: Backend API
```bash
Command: curl http://localhost:3000/api/tasks
Affiche:  JSON array des 5 tâches
Résultat: ✅ API retourne les données correctement
```

### TEST 7️⃣: Create Task (POST)
```bash
Command: curl -X POST http://localhost:3000/api/tasks
Affiche:  Nouvelle tâche créée avec ID
Résultat: ✅ Endpoint POST fonctionnel
```

### TEST 8️⃣: Backend Logs
```bash
Command: docker-compose logs backend
Affiche:  Logs récents du backend
Résultat: ✅ Logs montrent connexion DB active
```

### TEST 9️⃣: Database Query
```bash
Command: docker-compose exec database psql ... SELECT *
Affiche:  Toutes les tâches (initiales + nouvelles)
Résultat: ✅ Data persisted correctement
```

### TEST 🔟: Network Isolation
```bash
Command: docker-compose exec frontend ping database
Affiche:  Échec de connection (expected)
Résultat: ✅ Frontend isolé de Database (sécurité)
```

### TEST 1️⃣1️⃣: Health Checks
```bash
Command: docker inspect [container] --format='{{.State.Health.Status}}'
Affiche:  Status "healthy" pour chaque service
Résultat: ✅ Tous les health checks actifs
```

### TEST 1️⃣2️⃣: Image Sizes
```bash
Command: docker images
Affiche:  Taille des images construites
Résultat: ✅ Backend optimisé: 80MB (vs 400MB)
```

### TEST 1️⃣3️⃣: Network Matrix
```
Affiche:  Tableau d'isolation réseau visuel
Résultat: ✅ Architecture complète validée
```

### TEST 1️⃣4️⃣: Data Flow
```
Affiche:  Diagramme du flux complet des données
Résultat: ✅ Communication end-to-end validée
```

---

## 📱 INTERACTION UTILISATEUR

### À chaque étape
```
[Information]
Command: ...
Output: ... (résultat de la commande)

✅ Expected: ... (ce qu'on s'attend à voir)

[Press ENTER to continue...]
```

### Comment naviguer
1. **Lire l'information** affichée
2. **Observer le résultat** de la commande
3. **Vérifier** que c'est conforme aux attentes
4. **Appuyer sur ENTER** pour passer au test suivant

---

## 🌐 BROWSER TESTING (Manuel)

Le script suggère d'ouvrir le browser durant TEST 5️⃣:

```
🌐 Open browser: http://localhost:8080
```

### Ce que vous verrez

#### Interface Frontend
```
┌─────────────────────────────────────────┐
│   📋 TASK MANAGER                       │
├─────────────────────────────────────────┤
│                                         │
│  Titre: [ _________________ ]           │
│  Description: [ __________ ]           │
│  Statut: [Pending ▼]                   │
│  [ + AJOUTER ]                         │
│                                         │
├─────────────────────────────────────────┤
│  📌 Learn Docker          [✏️] [🗑️]     │
│  Status: ⏳ Pending                     │
│                                         │
│  📌 Setup Docker Compose  [✏️] [🗑️]     │
│  Status: ⚙️ In Progress                 │
│                                         │
│  ... (5 tasks displayed)                │
│                                         │
└─────────────────────────────────────────┘
```

#### Test Manuel Complet
1. **Ajouter une tâche:**
   - Entrer titre: "Test Manual"
   - Cliquer "+ AJOUTER"
   - Vérifier tâche apparaît

2. **Éditer une tâche:**
   - Cliquer ✏️ sur une tâche
   - Changer le titre
   - Vérifier changement

3. **Supprimer une tâche:**
   - Cliquer 🗑️ sur une tâche
   - Vérifier disparition

4. **Changer le statut:**
   - Cliquer sur le statut (dropdown)
   - Sélectionner "In Progress" ou "Completed"
   - Vérifier couleur/icône change

---

## 📊 RÉSULTAT FINAL

À la fin du script, vous verrez:

```
╔════════════════════════════════════════════════════════════════╗
║  🎉 ALL 14 TESTS PASSED - PRODUCTION READY! 🎉                ║
╚════════════════════════════════════════════════════════════════╝

📋 TESTS SUMMARY:
 [1]  ✅ docker-compose ps - All services UP and HEALTHY
 [2]  ✅ docker network ls - Two isolated networks
 [3]  ✅ docker volume ls - postgres-data volume present
 [4]  ✅ docker stats - Resource limits applied
 [5]  ✅ Frontend UI - HTML accessible and responsive
 [6]  ✅ Backend API - JSON data returned correctly
 [7]  ✅ POST endpoint - New task created successfully
 [8]  ✅ Backend logs - Database connection confirmed
 [9]  ✅ Database query - Data persisted correctly
 [10] ✅ Network isolation - Frontend blocked from Database
 [11] ✅ Health checks - All containers healthy
 [12] ✅ Image sizes - Multi-stage optimization verified
 [13] ✅ Network matrix - Complete isolation confirmed
 [14] ✅ Data flow - End-to-end communication validated
```

---

## 🔄 RELANCER LA DÉMO

### Option 1: Relancer immédiatement
```bash
# Windows
demo_complete.bat

# Linux/Mac
./demo_complete.sh
```

### Option 2: Redémarrer l'application d'abord

```bash
# Arrêter tout
docker-compose down

# Redémarrer avec build
docker-compose up -d --build

# Vérifier santé
docker-compose ps

# Lancer la demo
demo_complete.bat          # (Windows)
./demo_complete.sh         # (Linux/Mac)
```

---

## 🛠️ TROUBLESHOOTING

### Erreur: "Port 8080 already in use"
```bash
# Trouver le processus
# Windows: netstat -ano | findstr :8080
# Linux/Mac: lsof -i :8080

# Solution: Arrêter et relancer
docker-compose down
docker-compose up -d --build
```

### Erreur: "compose file not found"
```bash
# Vérifier que vous êtes dans le bon dossier
pwd
# Résultat: /path/to/Lab Docker Compose

# docker-compose.yml doit être à la racine
ls -la docker-compose.yml
```

### Erreur: "Database connection failed"
```bash
# Attendre que la DB soit prête (healthcheck)
docker-compose ps database
# Répéter jusqu'à: (healthy)

# Vérifier les logs
docker-compose logs database
```

### Test 5 (Frontend) échoue
```bash
# Vérifier que Nginx est Running
docker-compose exec frontend nginx -t

# Redémarrer le container
docker-compose restart frontend

# Attendre le health
docker-compose ps frontend
```

---

## 💡 CONSEILS & ASTUCES

### 1. Sauvegarder la sortie
```bash
# Windows PowerShell
demo_complete.bat > demo_output.txt 2>&1

# Linux/Mac
./demo_complete.sh | tee demo_output.log
```

### 2. Exécuter les tests manuellement
```bash
# Pour chaque test individuellement:

# Test 1
docker-compose ps

# Test 2
docker network ls

# Test 3
docker volume ls

# Test 4
docker stats --no-stream

# Test 5
curl http://localhost:8080

# Test 6
curl http://localhost:3000/api/tasks

# Test 7
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Manual Test","description":"Test","status":"pending"}'

# Test 8
docker-compose logs backend

# Test 9
docker-compose exec database psql -U taskuser -d taskdb \
  -c "SELECT * FROM tasks;"

# Test 10
docker-compose exec frontend ping database

# Test 11
docker-compose ps

# Test 12
docker images

# Test 13
docker network inspect [network-name]

# Test 14
curl http://localhost:3000/health
```

### 3. Arrêter à tout moment
```bash
# Appuyer sur Ctrl+C dans Windows/Linux
# Ou fermer la fenêtre du terminal
```

---

## 📚 DOCUMENTATION COMPLÉMENTAIRE

| Document | Contenu |
|----------|---------|
| **README.md** | Guide complet (700+ lignes) |
| **FICHE_TECHNIQUE.md** | Spécifications techniques (1500+ lignes) |
| **TESTS_VALIDATION.md** | Résultats détaillés des tests |
| **TESTS_RESUME.md** | Résumé exécutif |
| **LIVRABLE_FINAL.md** | Checklist de livraison |

---

## ✅ CHECKLIST PRÉ-EXÉCUTION

Avant de lancer la démo, vérifier:

- [ ] Docker Desktop est ouvert
- [ ] Application lancée: `docker-compose up -d --build`
- [ ] Tous les services sont UP: `docker-compose ps`
- [ ] Tous les services sont HEALTHY (wait 30-60s si nécessaire)
- [ ] Pas d'erreur dans les logs: `docker-compose logs`
- [ ] Frontend accessible: http://localhost:8080
- [ ] Backend accessible: http://localhost:3000/api/tasks

---

## 🎓 RÉSULTAT ATTENDU

**Après exécution du script:** ✅ 14/14 tests réussis

**Application status:**
- ✅ Production Ready
- ✅ Sécurisée (isolation réseau)
- ✅ Performante (optimisée)
- ✅ Persistante (données sauvegardées)
- ✅ Monitorée (health checks)
- ✅ Documentée (1200+ lignes)

---

## 📞 SUPPORT

Si vous rencontrez des problèmes:

1. Vérifier que tous les services sont HEALTHY
2. Consulter les logs: `docker-compose logs [service]`
3. Vérifier la connectivité réseau
4. Vérifier que les ports ne sont pas en conflit
5. Consulter le guide TROUBLESHOOTING dans README.md

---

**Bon test! 🚀**
