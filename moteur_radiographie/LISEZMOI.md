# Moteur « Radiographie » (Reels Nendy Services)
- rtpl.html : modèle commun (scanner, fuites, diagnostic, réparation, carte de fin). Un épisode = un fichier ep_*.js (titres, fuites, réparations, diagnostic, board()).
- Construire : remplacer __EP__ par ep_xxx.js dans rtpl.html → rx_xxx.html ; common.js → common_built.js (logos injectés) ; polices dans f/ (@fontsource instrument-serif, jost, dm-mono, montserrat).
- Rendu : node vr.js rx_xxx.html sortie (Playwright, 30 im/s, 1080×1920, 3,2 Mb/s, sans son). Tempo 129 BPM (Let Me Think About It), 72 temps = 33,5 s.
