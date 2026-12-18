// Mini-plan de la visite (plan schématique établi d'après les photos 360, positions estimées).
// offset = angle à ajouter au yaw Marzipano pour obtenir le cap sur le plan (0 = haut, sens horaire).
window.PLAN_CONFIG = {
  "floors": {
    "rdc": {
      "label": "Plan · Rez-de-jardin",
      "image": "iad-theme/plan.png",
      "width": 416,
      "height": 584
    }
  },
  "scenes": {
    "0-facade": {
      "floor": "rdc",
      "x": 204,
      "y": 552,
      "offset": 272
    },
    "1-accueil": {
      "floor": "rdc",
      "x": 204,
      "y": 452,
      "offset": 271
    },
    "2-espace-central": {
      "floor": "rdc",
      "x": 164,
      "y": 224,
      "offset": 164
    },
    "3-cabine-1": {
      "floor": "rdc",
      "x": 320,
      "y": 264,
      "offset": 159
    },
    "4-cabine-2": {
      "floor": "rdc",
      "x": 320,
      "y": 344,
      "offset": 197
    },
    "5-cabine-3": {
      "floor": "rdc",
      "x": 320,
      "y": 180,
      "offset": 192
    },
    "6-cour-anglaise": {
      "floor": "rdc",
      "x": 208,
      "y": 80,
      "offset": 180
    }
  }
};
