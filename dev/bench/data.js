window.BENCHMARK_DATA = {
  "lastUpdate": 1795776570937,
  "repoUrl": "https://github.com/arnaudmut/repomix",
  "entries": {
    "Repomix Performance": [
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98154fcbc9ba0d212d7f5649a7a463b128e58c09",
          "message": "Merge pull request #2070 from yamadashy/feat/secretlint-v14\n\nperf(security): Upgrade to Secretlint v14 and use its built-in recommend preset",
          "timestamp": "2026-11-26T21:43:00+09:00",
          "tree_id": "ea4e6fe06b22f34d8f9fa1e0cb9dfed64e50e2f0",
          "url": "https://github.com/arnaudmut/repomix/commit/98154fcbc9ba0d212d7f5649a7a463b128e58c09"
        },
        "date": 1795776570730,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 887,
            "range": "±170",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 775ms, Q3: 945ms\nAll times: 679, 727, 729, 731, 741, 761, 771, 775, 807, 808, 828, 831, 846, 859, 866, 887, 889, 894, 903, 913, 935, 938, 945, 948, 967, 1004, 1030, 1088, 1118, 1208ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 627,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 622ms, Q3: 635ms\nAll times: 613, 615, 620, 620, 621, 622, 623, 623, 624, 624, 627, 629, 631, 633, 634, 635, 635, 641, 645, 650ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1323,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1317ms, Q3: 1340ms\nAll times: 1300, 1301, 1304, 1314, 1316, 1317, 1319, 1320, 1322, 1323, 1323, 1326, 1330, 1335, 1336, 1340, 1342, 1344, 1352, 1353ms"
          }
        ]
      }
    ]
  }
}