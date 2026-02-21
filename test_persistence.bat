@echo off
REM TEST 5: Persistance des données - Script de test

cd "C:\Users\ghazi\OneDrive\Desktop\M1 DevOps\S2\Mr Haythem\Lab Docker Compose"

echo.
echo ========================================================================
echo TEST 5: PERSISTANCE DES DONNEES
echo ========================================================================
echo.

echo [1/4] Afficher les taches avant redémarrage...
echo Commande: curl http://localhost:3000/api/tasks | jq 'length'
echo.

REM Faire la requête et compter les résultats
powershell -Command "((Invoke-WebRequest -Uri 'http://localhost:3000/api/tasks' -UseBasicParsing).Content | ConvertFrom-Json).Count" > before.txt

echo Nombre de taches: 
type before.txt
echo.
echo.

echo [2/4] Arreter les conteneurs (docker-compose down)...
docker-compose down

echo.
echo Attendre 5 secondes...
timeout /t 5 /nobreak
echo.
echo.

echo [3/4] Redémarrer les services (docker-compose up -d)...
docker-compose up -d

echo.
echo Attendre 15 secondes que les services deviennent healthy...
timeout /t 15 /nobreak
echo.
echo.

echo [4/4] Afficher les taches après redémarrage...
echo Commande: curl http://localhost:3000/api/tasks | jq 'length'
echo.

powershell -Command "((Invoke-WebRequest -Uri 'http://localhost:3000/api/tasks' -UseBasicParsing).Content | ConvertFrom-Json).Count" > after.txt

echo Nombre de taches: 
type after.txt
echo.

echo ========================================================================
echo RESULTAT:
echo ========================================================================
powershell -Command "^
$before = Get-Content 'before.txt' | Out-String; ^
$after = Get-Content 'after.txt' | Out-String; ^
Write-Host ('Avant: ' + $before.Trim() + ' taches'); ^
Write-Host ('Apres: ' + $after.Trim() + ' taches'); ^
if ($before -eq $after) { ^
  Write-Host '✓ TEST REUSSI: Les donnees PERSISTENT!' -ForegroundColor Green; ^
} else { ^
  Write-Host '✗ TEST ECHOUE: Les donnees ont ete perdues' -ForegroundColor Red; ^
}"

del before.txt after.txt
echo.
