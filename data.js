var APP_DATA = {
  "scenes": [
    {
      "id": "0-facade",
      "name": "Façade",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 1.3744467859455345,
        "pitch": 0.27707963267948976,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.5315264186250244,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "1-accueil"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-accueil",
      "name": "Accueil",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.0,
        "pitch": 0.23780972450961718,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -1.4137166941154067,
          "pitch": 0.6675884388878311,
          "rotation": 0,
          "target": "0-facade"
        },
        {
          "yaw": 1.6100662349647687,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "2-espace-central"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-espace-central",
      "name": "Espace central",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.3744467859455345,
        "pitch": 0.23780972450961718,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.23561944901923434,
          "pitch": 0.5105088062083413,
          "rotation": 0,
          "target": "1-accueil"
        },
        {
          "yaw": -2.002765316663493,
          "pitch": 0.746128255227576,
          "rotation": 0,
          "target": "5-cabine-3"
        },
        {
          "yaw": -0.4319689898685964,
          "pitch": 0.6675884388878311,
          "rotation": 0,
          "target": "4-cabine-2"
        },
        {
          "yaw": -1.2173671532660446,
          "pitch": 0.746128255227576,
          "rotation": 0,
          "target": "3-cabine-1"
        },
        {
          "yaw": 2.552544031041707,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "6-cour-anglaise"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-cabine-1",
      "name": "Cabine 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.07853981633974455,
        "pitch": 0.23780972450961718,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.1205750411731104,
          "pitch": 0.8246680715673206,
          "rotation": 0,
          "target": "2-espace-central"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-cabine-2",
      "name": "Cabine 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.1780972450961724,
        "pitch": 0.23780972450961718,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.7278759594743864,
          "pitch": 0.9817477042468103,
          "rotation": 0,
          "target": "2-espace-central"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-cabine-3",
      "name": "Cabine 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.7068583470577033,
        "pitch": 0.23780972450961718,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.590431280879833,
          "pitch": 0.7068583470577033,
          "rotation": 0,
          "target": "2-espace-central"
        },
        {
          "yaw": 2.6703537555513246,
          "pitch": 0.8246680715673206,
          "rotation": 0,
          "target": "6-cour-anglaise"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-cour-anglaise",
      "name": "Cour anglaise",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.0,
        "pitch": 0.0414601836602551,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.9032078879070659,
          "pitch": 0.6675884388878311,
          "rotation": 0,
          "target": "2-espace-central"
        },
        {
          "yaw": -1.1388273369263002,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "5-cabine-3"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Institut de beauté - Juvignac",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
