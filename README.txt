Motion Studio AI — prototype local Windows
1. Installer Ollama : winget install --id Ollama.Ollama -e
2. Rouvrir PowerShell. ollama pull qwen2.5-coder:3b (petit modèle de départ).
3. Dans ce dossier : npm install
4. npx givemotion doctor
5. Si nécessaire : npx givemotion install
6. npm start
7. Ouvrir http://127.0.0.1:8787
Le modèle produit un storyboard JSON ; un moteur HTML contrôlé génère les animations et GiveMotion rend le MP4. Pas de code arbitraire généré exécuté. Pas d'accès aux sites clients ni à InboxPilot. Pas de connexion mobile dans cette version. Pas d'import de photos, logos ou audio pour l'instant. Le rendu et les vérifications réelles nécessitent Ollama, Chrome, FFmpeg et GiveMotion sur votre PC. Les sorties restent dans projects, même après redémarrage (historique UI non persistant). Les modèles peuvent inventer des informations : relire avant publication.
