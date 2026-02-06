# Dossier Assets

## Pour ajouter votre vidéo:

1. Placez votre fichier vidéo (MP4) dans ce dossier, par exemple: `intro-video.mp4`

2. Dans le fichier `src/pages/LandingPage.tsx`, changez l'URL de la vidéo:

```jsx
<source src="/assets/intro-video.mp4" type="video/mp4" />
```

## Actuellement:
La vidéo utilise une URL externe de démonstration (Big Buck Bunny).

Pour utiliser votre propre vidéo locale, remplacez simplement l'URL par le chemin local.
