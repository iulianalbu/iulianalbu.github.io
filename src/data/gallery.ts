/** Gallery photos, newest first. `file` is in src/assets/images/gallery. `detect` holds labelled boxes for the CCTV-style overlay, as [x, y, w, h] fractions of the full image. */
export const gallery: { file: string; location: string; date: string; detect: { label: string; box: [number, number, number, number] }[] }[] = [
  {
    "file": "brasov-202612.jpg",
    "location": "Brasov, Romania",
    "date": "Dec 2026",
    "detect": [
      {
        "label": "berries",
        "box": [
          0.34,
          0.48,
          0.18,
          0.36
        ]
      },
      {
        "label": "berries",
        "box": [
          0.58,
          0.14,
          0.18,
          0.16
        ]
      }
    ]
  },
  {
    "file": "brasov-202611.jpg",
    "location": "Brasov, Romania",
    "date": "Nov 2026",
    "detect": [
      { "label": "tree", "box": [0.68, 0.12, 0.2, 0.13] },
      { "label": "rock", "box": [0.22, 0.33, 0.38, 0.18] }
    ]
  },
  {
    "file": "istanbul-202610-3.jpg",
    "location": "Istanbul, Turkey",
    "date": "Oct 2026",
    "detect": [
      {
        "label": "face",
        "box": [
          0.448,
          0.484,
          0.108,
          0.081
        ]
      },
      {
        "label": "undefined object",
        "box": [
          0.347,
          0.286,
          0.3,
          0.192
        ]
      }
    ]
  },
  {
    "file": "istanbul-202610-1.jpg",
    "location": "Istanbul, Turkey",
    "date": "Oct 2026",
    "detect": [
      {
        "label": "bird",
        "box": [
          0.418,
          0.404,
          0.092,
          0.066
        ]
      },
      {
        "label": "mosque",
        "box": [
          0.28,
          0.57,
          0.14,
          0.085
        ]
      }
    ]
  },
  {
    "file": "istanbul-202610-2.jpg",
    "location": "Istanbul, Turkey",
    "date": "Oct 2026",
    "detect": [
      {
        "label": "sun",
        "box": [
          0.49,
          0.455,
          0.06,
          0.04
        ]
      },
      {
        "label": "boat",
        "box": [
          0.4,
          0.576,
          0.131,
          0.032
        ]
      }
    ]
  },
  {
    "file": "pxl-20260412-174146767.jpg",
    "location": "Girona, Spain",
    "date": "Apr 2026",
    "detect": [
      {
        "label": "bridge",
        "box": [
          0,
          0,
          0.99,
          0.97
        ]
      }
    ]
  },
  {
    "file": "pxl-20260409-155911668-long-exposure-01.jpg",
    "location": "Barcelona, Spain",
    "date": "Apr 2026",
    "detect": [
      {
        "label": "building",
        "box": [
          0,
          0.15,
          1,
          0.45
        ]
      },
      {
        "label": "water",
        "box": [
          0,
          0.61,
          1,
          0.37
        ]
      }
    ]
  },
  {
    "file": "pxl-20260404-181517186.jpg",
    "location": "Barcelona, Spain",
    "date": "Apr 2026",
    "detect": [
      {
        "label": "sun",
        "box": [
          0.09,
          0.69,
          0.13,
          0.13
        ]
      },
      {
        "label": "church",
        "box": [
          0.7,
          0,
          0.3,
          1
        ]
      }
    ]
  },
  {
    "file": "pxl-20260411-160325081.jpg",
    "location": "Incles, Andorra",
    "date": "Apr 2026",
    "detect": [
      {
        "label": "building",
        "box": [
          0.6,
          0.488,
          0.4,
          0.272
        ]
      },
      {
        "label": "building",
        "box": [
          0.432,
          0.359,
          0.284,
          0.094
        ]
      }
    ]
  },
  {
    "file": "pxl-20260408-101755379.jpg",
    "location": "Barcelona, Spain",
    "date": "Apr 2026",
    "detect": [
      {
        "label": "church",
        "box": [
          0.407,
          0.513,
          0.183,
          0.225
        ]
      }
    ]
  },
  {
    "file": "pxl-20260410-172705081.jpg",
    "location": "Encamp, Andorra",
    "date": "Apr 2026",
    "detect": [
      {
        "label": "water",
        "box": [
          0.47,
          0.49,
          0.53,
          0.17
        ]
      }
    ]
  },
  {
    "file": "pxl-20260408-115229182.jpg",
    "location": "Barcelona, Spain",
    "date": "Apr 2026",
    "detect": [
      {
        "label": "tower",
        "box": [
          0.377,
          0.016,
          0.623,
          0.984
        ]
      }
    ]
  },
  {
    "file": "pxl-20260409-152641029-mp.jpg",
    "location": "Barcelona, Spain",
    "date": "Apr 2026",
    "detect": [
      {
        "label": "tower",
        "box": [
          0.37,
          0.04,
          0.25,
          0.81
        ]
      }
    ]
  },
  {
    "file": "pxl-20260407-094539419.jpg",
    "location": "Valencia, Spain",
    "date": "Apr 2026",
    "detect": [
      {
        "label": "building",
        "box": [
          0.43,
          0.12,
          0.57,
          0.81
        ]
      },
      {
        "label": "building",
        "box": [
          0,
          0,
          0.33,
          0.93
        ]
      }
    ]
  },
  {
    "file": "pxl-20260313-111200598.jpg",
    "location": "Porto, Portugal",
    "date": "Mar 2026",
    "detect": [
      {
        "label": "statue",
        "box": [
          0.477,
          0.247,
          0.104,
          0.337
        ]
      }
    ]
  },
  {
    "file": "pxl-20260316-171517807.jpg",
    "location": "Cabo da Roca, Portugal",
    "date": "Mar 2026",
    "detect": [
      {
        "label": "rock",
        "box": [
          0.332,
          0.425,
          0.324,
          0.228
        ]
      }
    ]
  },
  {
    "file": "pxl-20260312-183926866.jpg",
    "location": "Porto, Portugal",
    "date": "Mar 2026",
    "detect": [
      {
        "label": "boat",
        "box": [
          0.343,
          0.62,
          0.04,
          0.024
        ]
      },
      {
        "label": "building",
        "box": [
          0.903,
          0.556,
          0.097,
          0.18
        ]
      }
    ]
  },
  {
    "file": "pxl-20260314-160320501.jpg",
    "location": "Lisbon, Portugal",
    "date": "Mar 2026",
    "detect": [
      {
        "label": "flower",
        "box": [
          0.37,
          0.39,
          0.25,
          0.23
        ]
      }
    ]
  },
  {
    "file": "pxl-20260311-122653692.jpg",
    "location": "Porto, Portugal",
    "date": "Mar 2026",
    "detect": [
      {
        "label": "bird",
        "box": [
          0.45,
          0.65,
          0.14,
          0.08
        ]
      }
    ]
  },
  {
    "file": "pxl-20260314-163959639.jpg",
    "location": "Lisbon, Portugal",
    "date": "Mar 2026",
    "detect": [
      {
        "label": "plant",
        "box": [
          0.21,
          0.23,
          0.68,
          0.61
        ]
      }
    ]
  },
  {
    "file": "pxl-20260107-181534470.jpg",
    "location": "Madeira, Portugal",
    "date": "Jan 2026",
    "detect": [
      {
        "label": "sun",
        "box": [
          0.515,
          0.415,
          0.06,
          0.05
        ]
      }
    ]
  },
  {
    "file": "pxl-20260105-181709855.jpg",
    "location": "Madeira, Portugal",
    "date": "Jan 2026",
    "detect": [
      {
        "label": "undefined object",
        "box": [
          0.655,
          0.585,
          0.055,
          0.03
        ]
      }
    ]
  },
  {
    "file": "pxl-20260107-182144580.jpg",
    "location": "Madeira, Portugal",
    "date": "Jan 2026",
    "detect": [
      {
        "label": "sun",
        "box": [
          0.41,
          0.475,
          0.17,
          0.02
        ]
      },
      {
        "label": "mountain",
        "box": [
          0,
          0.57,
          1,
          0.43
        ]
      }
    ]
  },
  {
    "file": "pxl-20260104-143254251.jpg",
    "location": "Madeira, Portugal",
    "date": "Jan 2026",
    "detect": [
      {
        "label": "water",
        "box": [
          0.33,
          0.37,
          0.28,
          0.45
        ]
      }
    ]
  },
  {
    "file": "vertical-3.jpg",
    "location": "Madeira, Portugal",
    "date": "Jan 2026",
    "detect": [
      {
        "label": "mountain",
        "box": [
          0,
          0.02,
          1,
          0.52
        ]
      }
    ]
  },
  {
    "file": "pxl-20260102-143351996.jpg",
    "location": "Madeira, Portugal",
    "date": "Jan 2026",
    "detect": [
      {
        "label": "rock",
        "box": [
          0.31,
          0.53,
          0.09,
          0.14
        ]
      },
      {
        "label": "mountain",
        "box": [
          0.59,
          0.38,
          0.17,
          0.17
        ]
      }
    ]
  },
  {
    "file": "pxl-20260107-124947263-mp.jpg",
    "location": "Madeira, Portugal",
    "date": "Jan 2026",
    "detect": [
      {
        "label": "rock",
        "box": [
          0.18,
          0.525,
          0.39,
          0.16
        ]
      },
      {
        "label": "rock",
        "box": [
          0.148,
          0.432,
          0.25,
          0.094
        ]
      }
    ]
  },
  {
    "file": "pxl-20260106-094403833.jpg",
    "location": "Madeira, Portugal",
    "date": "Jan 2026",
    "detect": [
      {
        "label": "building",
        "box": [
          0.082,
          0.256,
          0.77,
          0.45
        ]
      }
    ]
  },
  {
    "file": "horizontal-4.jpg",
    "location": "Madeira, Portugal",
    "date": "Jan 2026",
    "detect": [
      {
        "label": "car",
        "box": [
          0.242,
          0.448,
          0.6,
          0.39
        ]
      }
    ]
  },
  {
    "file": "pxl-20251230-162936846.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "arch",
        "box": [
          0.422,
          0.346,
          0.132,
          0.227
        ]
      }
    ]
  },
  {
    "file": "pxl-20251228-151532375-2.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "mountain",
        "box": [
          0.64,
          0.5,
          0.32,
          0.2
        ]
      },
      {
        "label": "mountain",
        "box": [
          0,
          0.56,
          0.354,
          0.3
        ]
      }
    ]
  },
  {
    "file": "pxl-20251225-151620106.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "building",
        "box": [
          0,
          0.43,
          0.62,
          0.28
        ]
      },
      {
        "label": "tree",
        "box": [
          0.21,
          0,
          0.79,
          0.72
        ]
      }
    ]
  },
  {
    "file": "pxl-20251224-134439405.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "bridge",
        "box": [
          0.03,
          0.45,
          0.97,
          0.28
        ]
      }
    ]
  },
  {
    "file": "horizontal-2.jpg",
    "location": "Brasov, Romania",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "sun",
        "box": [
          0.707,
          0.194,
          0.149,
          0.194
        ]
      },
      {
        "label": "mountain",
        "box": [
          0,
          0.48,
          1,
          0.22
        ]
      }
    ]
  },
  {
    "file": "pxl-20251230-163655216.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "tree",
        "box": [
          0.39,
          0,
          0.61,
          0.64
        ]
      }
    ]
  },
  {
    "file": "pxl-20251227-135933634.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "rock",
        "box": [
          0,
          0.17,
          0.48,
          0.66
        ]
      },
      {
        "label": "rock",
        "box": [
          0.44,
          0.46,
          0.27,
          0.4
        ]
      }
    ]
  },
  {
    "file": "pxl-20251225-164008209.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "bird",
        "box": [
          0.53,
          0.14,
          0.07,
          0.06
        ]
      },
      {
        "label": "bird",
        "box": [
          0.45,
          0.45,
          0.22,
          0.09
        ]
      }
    ]
  },
  {
    "file": "pxl-20251224-135426383.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "bird",
        "box": [
          0.07,
          0.24,
          0.93,
          0.76
        ]
      },
      {
        "label": "bird",
        "box": [
          0.64,
          0.2,
          0.36,
          0.36
        ]
      }
    ]
  },
  {
    "file": "pxl-20251230-180701197.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "sun",
        "box": [
          0.44,
          0.58,
          0.07,
          0.03
        ]
      }
    ]
  },
  {
    "file": "pxl-20251227-145638150.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "tree",
        "box": [
          0,
          0,
          0.52,
          0.97
        ]
      }
    ]
  },
  {
    "file": "horizontal-1.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "mountain",
        "box": [
          0.13,
          0.33,
          0.87,
          0.48
        ]
      }
    ]
  },
  {
    "file": "pxl-20251224-155834944.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "flower",
        "box": [
          0.09,
          0.19,
          0.75,
          0.61
        ]
      }
    ]
  },
  {
    "file": "pxl-20251229-182716979.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "church",
        "box": [
          0.484,
          0.347,
          0.163,
          0.308
        ]
      }
    ]
  },
  {
    "file": "pxl-20251226-154410702.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "person",
        "box": [
          0.269,
          0.1,
          0.566,
          0.9
        ]
      },
      {
        "label": "face",
        "box": [
          0.517,
          0.33,
          0.164,
          0.21
        ]
      }
    ]
  },
  {
    "file": "vertical-1.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "rock",
        "box": [
          0.289,
          0.394,
          0.444,
          0.606
        ]
      }
    ]
  },
  {
    "file": "pxl-20251224-184849094.jpg",
    "location": "Madeira, Portugal",
    "date": "Dec 2025",
    "detect": [
      {
        "label": "church",
        "box": [
          0.161,
          0.668,
          0.054,
          0.102
        ]
      }
    ]
  },
  {
    "file": "pxl-20250905-035043921.jpg",
    "location": "Brasov, Romania",
    "date": "Sep 2025",
    "detect": [
      {
        "label": "sun",
        "box": [
          0.456,
          0.598,
          0.058,
          0.044
        ]
      }
    ]
  },
  {
    "file": "pxl-20250830-075452406-pano.jpg",
    "location": "Fagaras, Romania",
    "date": "Aug 2025",
    "detect": [
      {
        "label": "mountain",
        "box": [
          0.33,
          0.44,
          0.5,
          0.48
        ]
      }
    ]
  },
  {
    "file": "pxl-20250830-093457074-raw-01-cover.jpg",
    "location": "Fagaras, Romania",
    "date": "Aug 2025",
    "detect": [
      {
        "label": "water",
        "box": [
          0,
          0.17,
          0.8,
          0.79
        ]
      }
    ]
  },
  {
    "file": "pxl-20250621-070532972.jpg",
    "location": "Bucegi, Romania",
    "date": "Jun 2025",
    "detect": [
      {
        "label": "tower",
        "box": [
          0.341,
          0.17,
          0.034,
          0.058
        ]
      },
      {
        "label": "mountain",
        "box": [
          0,
          0.22,
          1,
          0.7
        ]
      }
    ]
  },
  {
    "file": "pxl-20250603-122520326-portrait-original.jpg",
    "location": "Budva, Montenegro",
    "date": "Jun 2025",
    "detect": [
      {
        "label": "statue",
        "box": [
          0.352,
          0.274,
          0.267,
          0.513
        ]
      }
    ]
  },
  {
    "file": "pxl-20250603-174053949.jpg",
    "location": "Sveti Stefan, Montenegro",
    "date": "Jun 2025",
    "detect": [
      {
        "label": "building",
        "box": [
          0.353,
          0.295,
          0.566,
          0.133
        ]
      }
    ]
  },
  {
    "file": "pxl-20250602-125406606-mp.jpg",
    "location": "Dubrovnik, Croatia",
    "date": "Jun 2025",
    "detect": [
      {
        "label": "tower",
        "box": [
          0.49,
          0.59,
          0.1,
          0.12
        ]
      }
    ]
  },
  {
    "file": "pxl-20250531-163945572.jpg",
    "location": "Virpazar, Montenegro",
    "date": "May 2025",
    "detect": [
      {
        "label": "plant",
        "box": [
          0,
          0.57,
          1,
          0.43
        ]
      },
      {
        "label": "mountain",
        "box": [
          0.55,
          0.37,
          0.45,
          0.1
        ]
      }
    ]
  },
  {
    "file": "pxl-20250503-170935807.jpg",
    "location": "Kaliakra, Bulgaria",
    "date": "May 2025",
    "detect": [
      {
        "label": "tower",
        "box": [
          0.02,
          0.465,
          0.71,
          0.08
        ]
      },
      {
        "label": "water",
        "box": [
          0,
          0.61,
          0.69,
          0.39
        ]
      }
    ]
  },
  {
    "file": "img-20250530-wa0067.jpg",
    "location": "Kotor, Montenegro",
    "date": "May 2025",
    "detect": [
      {
        "label": "boat",
        "box": [
          0.45,
          0.57,
          0.083,
          0.124
        ]
      }
    ]
  },
  {
    "file": "pxl-20250501-164611624.jpg",
    "location": "Agalina, Bulgaria",
    "date": "May 2025",
    "detect": [
      {
        "label": "sun",
        "box": [
          0.505,
          0.533,
          0.045,
          0.035
        ]
      }
    ]
  },
  {
    "file": "img-20250530-wa0094.jpg",
    "location": "Kotor, Montenegro",
    "date": "May 2025",
    "detect": [
      {
        "label": "tower",
        "box": [
          0.781,
          0.449,
          0.122,
          0.234
        ]
      }
    ]
  },
  {
    "file": "pxl-20250529-163646318.jpg",
    "location": "Tara, Montenegro",
    "date": "May 2025",
    "detect": [
      {
        "label": "water",
        "box": [
          0.4,
          0.62,
          0.18,
          0.38
        ]
      }
    ]
  },
  {
    "file": "pxl-20250223-154154838.jpg",
    "location": "Brasov, Romania",
    "date": "Feb 2025",
    "detect": [
      {
        "label": "tree",
        "box": [
          0.053,
          0.608,
          0.639,
          0.163
        ]
      }
    ]
  },
  {
    "file": "pxl-20250118-130415951.jpg",
    "location": "Brasov, Romania",
    "date": "Jan 2025",
    "detect": [
      {
        "label": "mountain",
        "box": [
          0,
          0.49,
          1,
          0.13
        ]
      }
    ]
  },
  {
    "file": "pxl-20241208-141248359.jpg",
    "location": "Vama Veche, Romania",
    "date": "Dec 2024",
    "detect": [
      {
        "label": "boat",
        "box": [
          0.343,
          0.437,
          0.19,
          0.103
        ]
      },
      {
        "label": "boat",
        "box": [
          0.385,
          0.448,
          0.352,
          0.216
        ]
      }
    ]
  },
  {
    "file": "pxl-20241116-122242362.jpg",
    "location": "Sighisoara, Romania",
    "date": "Nov 2024",
    "detect": [
      {
        "label": "owl",
        "box": [
          0.41,
          0.461,
          0.085,
          0.113
        ]
      }
    ]
  },
  {
    "file": "vertical-6.jpg",
    "location": "Cluj, Romania",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "plant",
        "box": [
          0.376,
          0.283,
          0.335,
          0.313
        ]
      }
    ]
  },
  {
    "file": "pxl-20240818-171956236.jpg",
    "location": "Cluj, Romania",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "flower",
        "box": [
          0.4,
          0.176,
          0.32,
          0.092
        ]
      },
      {
        "label": "plant",
        "box": [
          0,
          0.176,
          1,
          0.824
        ]
      }
    ]
  },
  {
    "file": "pxl-20240813-095410780.jpg",
    "location": "Nessebar, Bulgaria",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "sign",
        "box": [
          0.088,
          0.376,
          0.81,
          0.162
        ]
      }
    ]
  },
  {
    "file": "pxl-20240821-153523502.jpg",
    "location": "Cluj, Romania",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "tree",
        "box": [
          0.66,
          0.53,
          0.09,
          0.14
        ]
      }
    ]
  },
  {
    "file": "vertical-4.jpg",
    "location": "Cluj, Romania",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "plant",
        "box": [
          0,
          0.3,
          1,
          0.7
        ]
      }
    ]
  },
  {
    "file": "pxl-20240813-100526682.jpg",
    "location": "Nessebar, Bulgaria",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "boat",
        "box": [
          0.29,
          0.63,
          0.57,
          0.24
        ]
      }
    ]
  },
  {
    "file": "pxl-20240824-133441406.jpg",
    "location": "Cluj, Romania",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "animal",
        "box": [
          0.334,
          0.388,
          0.275,
          0.228
        ]
      }
    ]
  },
  {
    "file": "pxl-20240820-074738000.jpg",
    "location": "Cluj, Romania",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "building",
        "box": [
          0.169,
          0.4,
          0.74,
          0.411
        ]
      }
    ]
  },
  {
    "file": "pxl-20240816-110401174-mp.jpg",
    "location": "Devetashka, Bulgaria",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "arch",
        "box": [
          0,
          0,
          0.88,
          0.79
        ]
      }
    ]
  },
  {
    "file": "vertical-2.jpg",
    "location": "Cluj, Romania",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "plant",
        "box": [
          0,
          0,
          1,
          1
        ]
      }
    ]
  },
  {
    "file": "pxl-20240819-151048506.jpg",
    "location": "Cluj, Romania",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "water",
        "box": [
          0,
          0.58,
          0.97,
          0.37
        ]
      }
    ]
  },
  {
    "file": "pxl-20240815-121813662-mp.jpg",
    "location": "Buzludzha, Bulgaria",
    "date": "Aug 2024",
    "detect": [
      {
        "label": "statue",
        "box": [
          0.097,
          0.513,
          0.27,
          0.34
        ]
      },
      {
        "label": "building",
        "box": [
          0.407,
          0.382,
          0.202,
          0.163
        ]
      }
    ]
  },
  {
    "file": "pxl-20240518-082455470.jpg",
    "location": "London, United Kingdom",
    "date": "May 2024",
    "detect": [
      {
        "label": "lamp",
        "box": [
          0.435,
          0.481,
          0.13,
          0.091
        ]
      },
      {
        "label": "sign",
        "box": [
          0.331,
          0.58,
          0.062,
          0.095
        ]
      }
    ]
  },
  {
    "file": "pxl-20240503-163911047.jpg",
    "location": "Ljubljana, Slovenia",
    "date": "May 2024",
    "detect": [
      {
        "label": "building",
        "box": [
          0,
          0,
          1,
          0.95
        ]
      },
      {
        "label": "sign",
        "box": [
          0.37,
          0.28,
          0.06,
          0.1
        ]
      }
    ]
  },
  {
    "file": "pxl-20240520-120905231-2.jpg",
    "location": "London, United Kingdom",
    "date": "May 2024",
    "detect": [
      {
        "label": "building",
        "box": [
          0.032,
          0.056,
          0.818,
          0.839
        ]
      }
    ]
  },
  {
    "file": "pxl-20240502-161141600.jpg",
    "location": "Plitvice, Croatia",
    "date": "May 2024",
    "detect": [
      {
        "label": "water",
        "box": [
          0.2,
          0.37,
          0.75,
          0.4
        ]
      }
    ]
  },
  {
    "file": "pxl-20240519-145800777.jpg",
    "location": "London, United Kingdom",
    "date": "May 2024",
    "detect": [
      {
        "label": "sign",
        "box": [
          0.692,
          0.751,
          0.282,
          0.199
        ]
      }
    ]
  },
  {
    "file": "pxl-20240501-122557350.jpg",
    "location": "Trogir, Croatia",
    "date": "May 2024",
    "detect": [
      {
        "label": "cat",
        "box": [
          0.32,
          0.4,
          0.42,
          0.25
        ]
      }
    ]
  },
  {
    "file": "pxl-20240429-080702090.jpg",
    "location": "Bol, Croatia",
    "date": "Apr 2024",
    "detect": [
      {
        "label": "tree",
        "box": [
          0,
          0.326,
          0.547,
          0.246
        ]
      }
    ]
  },
  {
    "file": "pxl-20240429-173848987-effects.jpg",
    "location": "Bol, Croatia",
    "date": "Apr 2024",
    "detect": [
      {
        "label": "church",
        "box": [
          0.403,
          0.286,
          0.097,
          0.261
        ]
      }
    ]
  },
  {
    "file": "pxl-20240427-124529694.jpg",
    "location": "Belgrade, Serbia",
    "date": "Apr 2024",
    "detect": [
      {
        "label": "sign",
        "box": [
          0.45,
          0.595,
          0.36,
          0.15
        ]
      }
    ]
  },
  {
    "file": "pxl-20240406-122004278.jpg",
    "location": "Brasov, Romania",
    "date": "Apr 2024",
    "detect": [
      {
        "label": "dog",
        "box": [
          0.385,
          0.469,
          0.348,
          0.199
        ]
      }
    ]
  },
  {
    "file": "pxl-20240330-141854411.jpg",
    "location": "Macin, Romania",
    "date": "Mar 2024",
    "detect": [
      {
        "label": "flower",
        "box": [
          0.453,
          0.402,
          0.122,
          0.17
        ]
      }
    ]
  },
  {
    "file": "pxl-20240309-103342683.jpg",
    "location": "Macin, Romania",
    "date": "Mar 2024",
    "detect": [
      {
        "label": "mountain",
        "box": [
          0,
          0.282,
          1,
          0.36
        ]
      },
      {
        "label": "tree",
        "box": [
          0.6,
          0.631,
          0.138,
          0.137
        ]
      }
    ]
  },
  {
    "file": "pxl-20240302-102142020.jpg",
    "location": "Macin, Romania",
    "date": "Mar 2024",
    "detect": [
      {
        "label": "rock",
        "box": [
          0.49,
          0.41,
          0.14,
          0.33
        ]
      },
      {
        "label": "rock",
        "box": [
          0.703,
          0.465,
          0.248,
          0.286
        ]
      }
    ]
  },
  {
    "file": "pxl-20231126-102848296.jpg",
    "location": "Vienna, Austria",
    "date": "Nov 2023",
    "detect": [
      {
        "label": "animal",
        "box": [
          0.428,
          0.429,
          0.227,
          0.195
        ]
      }
    ]
  },
  {
    "file": "pxl-20230617-093217880.jpg",
    "location": "Bucegi, Romania",
    "date": "Jun 2023",
    "detect": [
      {
        "label": "rock",
        "box": [
          0.463,
          0.448,
          0.325,
          0.217
        ]
      }
    ]
  },
  {
    "file": "pxl-20230419-151253519.jpg",
    "location": "Madeira, Portugal",
    "date": "Apr 2023",
    "detect": [
      {
        "label": "flower",
        "box": [
          0.528,
          0.33,
          0.059,
          0.106
        ]
      }
    ]
  },
  {
    "file": "pxl-20230418-082727262.jpg",
    "location": "Madeira, Portugal",
    "date": "Apr 2023",
    "detect": [
      {
        "label": "building",
        "box": [
          0.1,
          0.55,
          0.75,
          0.33
        ]
      },
      {
        "label": "tree",
        "box": [
          0,
          0.087,
          0.44,
          0.46
        ]
      }
    ]
  },
  {
    "file": "pxl-20230411-093855344.jpg",
    "location": "Madeira, Portugal",
    "date": "Apr 2023",
    "detect": [
      {
        "label": "bridge",
        "box": [
          0.438,
          0.584,
          0.311,
          0.045
        ]
      },
      {
        "label": "lamp",
        "box": [
          0.699,
          0.238,
          0.301,
          0.762
        ]
      }
    ]
  },
  {
    "file": "pxl-20220626-091538952.jpg",
    "location": "Busteni, Romania",
    "date": "Jun 2022",
    "detect": [
      {
        "label": "mountain",
        "box": [
          0,
          0.49,
          1,
          0.51
        ]
      }
    ]
  },
  {
    "file": "pxl-20220620-170058740.jpg",
    "location": "Bucharest, Romania",
    "date": "Jun 2022",
    "detect": [
      {
        "label": "building",
        "box": [
          0.253,
          0.353,
          0.513,
          0.199
        ]
      }
    ]
  },
  {
    "file": "pxl-20211120-092914909.jpg",
    "location": "Bucegi, Romania",
    "date": "Nov 2021",
    "detect": [
      {
        "label": "building",
        "box": [
          0.3,
          0.55,
          0.16,
          0.17
        ]
      },
      {
        "label": "bridge",
        "box": [
          0.56,
          0.56,
          0.09,
          0.13
        ]
      }
    ]
  },
  {
    "file": "pxl-20210605-152100940.jpg",
    "location": "Bucharest, Romania",
    "date": "Jun 2021",
    "detect": [
      {
        "label": "bridge",
        "box": [
          0.02,
          0.55,
          0.91,
          0.45
        ]
      },
      {
        "label": "lamp",
        "box": [
          0.57,
          0.335,
          0.07,
          0.06
        ]
      }
    ]
  },
  {
    "file": "pxl-20210530-075042422.jpg",
    "location": "Iasi, Romania",
    "date": "May 2021",
    "detect": [
      {
        "label": "building",
        "box": [
          0.266,
          0.34,
          0.527,
          0.38
        ]
      }
    ]
  },
  {
    "file": "vertical-5.jpg",
    "location": "Iasi, Romania",
    "date": "May 2021",
    "detect": [
      {
        "label": "statue",
        "box": [
          0.32,
          0.31,
          0.33,
          0.48
        ]
      }
    ]
  },
  {
    "file": "pxl-20210508-104531800.jpg",
    "location": "Cluj, Romania",
    "date": "May 2021",
    "detect": [
      {
        "label": "tree",
        "box": [
          0.38,
          0.24,
          0.26,
          0.57
        ]
      },
      {
        "label": "tree",
        "box": [
          0.67,
          0.33,
          0.14,
          0.3
        ]
      }
    ]
  },
  {
    "file": "img-8903-2.jpg",
    "location": "Bucegi, Romania",
    "date": "Aug 2020",
    "detect": [
      {
        "label": "rock",
        "box": [
          0.31,
          0.24,
          0.52,
          0.55
        ]
      }
    ]
  },
  {
    "file": "img-20191104-115559-2-edited.jpg",
    "location": "Bucharest, Romania",
    "date": "Nov 2019",
    "detect": [
      {
        "label": "building",
        "box": [
          0.55,
          0,
          0.45,
          0.6
        ]
      },
      {
        "label": "tree",
        "box": [
          0,
          0,
          0.22,
          0.74
        ]
      }
    ]
  },
  {
    "file": "20170816-111929-edited-1-.jpg",
    "location": "Bucegi, Romania",
    "date": "Aug 2017",
    "detect": [
      {
        "label": "dog",
        "box": [
          0.324,
          0.406,
          0.344,
          0.433
        ]
      }
    ]
  }
];
