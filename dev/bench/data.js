window.BENCHMARK_DATA = {
  "lastUpdate": 1796820500536,
  "repoUrl": "https://github.com/space-ast/ast",
  "entries": {
    "ast": [
      {
        "commit": {
          "author": {
            "email": "space_ast@163.com",
            "name": "axel",
            "username": "space-axel"
          },
          "committer": {
            "email": "space_ast@163.com",
            "name": "axel",
            "username": "space-axel"
          },
          "distinct": true,
          "id": "e96330debac6033815cf0985d1fa79bec23d498d",
          "message": "test: 验证 BENCH_DATA_TOKEN 能写入基线",
          "timestamp": "2026-12-09T20:08:48+08:00",
          "tree_id": "802a10f41a905417573ef3c8de8789712710031f",
          "url": "https://github.com/space-ast/ast/commit/e96330debac6033815cf0985d1fa79bec23d498d"
        },
        "date": 1796820500148,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "bmAxesTransform/bmICRFToECF_General",
            "value": 539.2774937084224,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 539.2035348777183 ns\nthreads: 1"
          },
          {
            "name": "bmAxesTransform/bmICRFToECF_Special",
            "value": 499.4220738542647,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 499.3667403478095 ns\nthreads: 1"
          },
          {
            "name": "bmAxesTransform/bmJ2000ToECF_General",
            "value": 428.40968436418274,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 428.3406826067987 ns\nthreads: 1"
          },
          {
            "name": "bmAxesTransform/bmJ2000ToECF_Special",
            "value": 390.04279324768885,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 390.0479959164242 ns\nthreads: 1"
          },
          {
            "name": "bmAxesTransform/bmJ2000ToGTOD_General",
            "value": 332.32253222396474,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 332.3271592296421 ns\nthreads: 1"
          },
          {
            "name": "bmAxesTransform/bmJ2000ToGTOD_Special",
            "value": 270.86608027308637,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 270.86972060261314 ns\nthreads: 1"
          },
          {
            "name": "bmBuffer/bmBufferMalloc",
            "value": 48.68518239028392,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 48.68603854243935 ns\nthreads: 1"
          },
          {
            "name": "bmBuffer/bmBufferNew",
            "value": 55.29222760555583,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 55.28950380866019 ns\nthreads: 1"
          },
          {
            "name": "bmBuffer/bmBufferStack",
            "value": 40.3207686817918,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 40.31739490693747 ns\nthreads: 1"
          },
          {
            "name": "bmBuffer/bmBufferAlloca",
            "value": 40.92630540044286,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 40.921772264467414 ns\nthreads: 1"
          },
          {
            "name": "bmCache/bmCacheStatic",
            "value": 3.340965608819627,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 3.3409118466421917 ns\nthreads: 1"
          },
          {
            "name": "bmCache/bmCacheExtern",
            "value": 3.521765372368419,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 3.5215213254800086 ns\nthreads: 1"
          },
          {
            "name": "bmCache/bmCacheStaticTL",
            "value": 7.214883217625347,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 7.2144093781961836 ns\nthreads: 1"
          },
          {
            "name": "bmCache/bmCacheExternTL",
            "value": 11.085209982648193,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 11.085387382914826 ns\nthreads: 1"
          },
          {
            "name": "bmContext/bmMockGetEOP_Extern",
            "value": 2.9893943417674467,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2.9891035215257653 ns\nthreads: 1"
          },
          {
            "name": "bmContext/bmMockGetEOP_Static",
            "value": 3.3461061465139115,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 3.346048558783433 ns\nthreads: 1"
          },
          {
            "name": "bmContext/bmMockGetEOP_Lazy",
            "value": 2.990412984884077,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2.990276368192466 ns\nthreads: 1"
          },
          {
            "name": "bmContext/bmMockGetEOP_ContextExtern",
            "value": 2.991809781889451,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2.9918616989311997 ns\nthreads: 1"
          },
          {
            "name": "bmContext/bmMockGetEOP_ContextStatic",
            "value": 3.3426518011902844,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 3.342704613920984 ns\nthreads: 1"
          },
          {
            "name": "bmContext/bmMockGetEOP_ContextStaticTL",
            "value": 10.390065541449994,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 10.38880706776447 ns\nthreads: 1"
          },
          {
            "name": "bmConvertUnit/bm_convert_by_str",
            "value": 27.474380392294297,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 27.47227262191591 ns\nthreads: 1"
          },
          {
            "name": "bmConvertUnit/bm_convert_by_unit",
            "value": 2.8137300955267253,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2.8137752160170275 ns\nthreads: 1"
          },
          {
            "name": "bmConvertUnit/bm_convert_direct",
            "value": 0.3521773436891184,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 0.3521612962316137 ns\nthreads: 1"
          },
          {
            "name": "bmConvertUnit/bm_convert_by_unit2",
            "value": 2.8143325994836164,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2.814271424679854 ns\nthreads: 1"
          },
          {
            "name": "bmConvertUnit/bm_convert_direct2",
            "value": 1.08200003978709e-9,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 1.0709999997970954e-9 ns\nthreads: 1"
          },
          {
            "name": "bmDynamicCast/bm_dynamic_cast_incorrect",
            "value": 31.628201705497247,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 31.62900783685529 ns\nthreads: 1"
          },
          {
            "name": "bmDynamicCast/bm_aobject_cast_incorrect",
            "value": 12.34504020333623,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 12.34533849529664 ns\nthreads: 1"
          },
          {
            "name": "bmDynamicCast/bm_dynamic_cast_correct",
            "value": 7.057668687171723,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 7.05678615551798 ns\nthreads: 1"
          },
          {
            "name": "bmDynamicCast/bm_aobject_cast_correct",
            "value": 9.50945045183131,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 9.509403116525698 ns\nthreads: 1"
          },
          {
            "name": "bmDynamicCast/bm_dynamic_cast_superclass",
            "value": 14.506812129614508,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 14.504190836148602 ns\nthreads: 1"
          },
          {
            "name": "bmDynamicCast/bm_aobject_cast_superclass",
            "value": 9.857252701850962,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 9.857418210720654 ns\nthreads: 1"
          },
          {
            "name": "bmDynamicCast/bm_dynamic_cast_childclass",
            "value": 0.3522071509185851,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 0.3522025779239489 ns\nthreads: 1"
          },
          {
            "name": "bmDynamicCast/bm_aobject_cast_childclass",
            "value": 10.58111955473622,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 10.581111030186054 ns\nthreads: 1"
          },
          {
            "name": "bmEphemeris/bmEphemerisDE",
            "value": 174.18384423958287,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 174.17156310473717 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<0>/BM_Lagrange_Small_SeqStored",
            "value": 758.8154312658085,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 758.7493716544542 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<0>/BM_Binary_Small_SeqStored",
            "value": 49884.017541778616,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 49884.65129785469 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<0>/BM_Lagrange_Small_SeqInterp",
            "value": 9319.064401589469,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 9318.34446639002 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<0>/BM_Binary_Small_SeqInterp",
            "value": 51445.48998044963,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 51438.98582600196 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<0>/BM_Lagrange_Small_RndStored",
            "value": 7610.896925858415,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 7611.0106871609505 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<0>/BM_Binary_Small_RndStored",
            "value": 1820378.6450216153,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 1820402.6926406913 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<0>/BM_Lagrange_Small_RndInterp",
            "value": 94819.10852888011,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 94817.68140794245 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<0>/BM_Binary_Small_RndInterp",
            "value": 1359730.5469255412,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 1359675.8834951448 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<1>/BM_Lagrange_Medium_SeqStored",
            "value": 7651.682871925293,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 7651.544848869914 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<1>/BM_Binary_Medium_SeqStored",
            "value": 121093.38119953965,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 121086.95617070365 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<1>/BM_Lagrange_Medium_SeqInterp",
            "value": 93990.29114490938,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 93984.48635957083 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<1>/BM_Binary_Medium_SeqInterp",
            "value": 201227.89595376884,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 201211.51300578148 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<1>/BM_Lagrange_Medium_RndStored",
            "value": 7810.391943699305,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 7810.521159366598 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<1>/BM_Binary_Medium_RndStored",
            "value": 22002293.947369512,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 22002572.47368423 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<1>/BM_Lagrange_Medium_RndInterp",
            "value": 96133.68584474585,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 96131.80159817277 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<1>/BM_Binary_Medium_RndInterp",
            "value": 21908490.789473344,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 21907252.21052615 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<2>/BM_Lagrange_Large_SeqStored",
            "value": 76907.73649872458,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 76905.79231605623 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<2>/BM_Binary_Large_SeqStored",
            "value": 772936.5999999252,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 772801.9888888872 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<2>/BM_Lagrange_Large_SeqInterp",
            "value": 946727.8004484748,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 946665.4506726452 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<2>/BM_Binary_Large_SeqInterp",
            "value": 1633710.3035018158,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 1633731.4163424259 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<2>/BM_Lagrange_Large_RndStored",
            "value": 8314.34729935455,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 8314.469159469492 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<2>/BM_Binary_Large_RndStored",
            "value": 29626980.857143182,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 29624948.64285706 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<2>/BM_Lagrange_Large_RndInterp",
            "value": 99955.7414772635,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 99952.48342803073 ns\nthreads: 1"
          },
          {
            "name": "bmEphemerisBinary/EphemFixture<2>/BM_Binary_Large_RndInterp",
            "value": 29991846.071425244,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 29990637.428571377 ns\nthreads: 1"
          },
          {
            "name": "bmGravityCalculator/bmCalcPertAcceleration2",
            "value": 5253.526395230163,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 5253.540503455331 ns\nthreads: 1"
          },
          {
            "name": "bmGravityCalculator/bmCalcPertAcceleration3",
            "value": 3662.5183880757263,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 3662.2838694529214 ns\nthreads: 1"
          },
          {
            "name": "bmHPOP/bmInitialize",
            "value": 2142997.7551020104,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2142993.663265305 ns\nthreads: 1"
          },
          {
            "name": "bmIO/bmGetFilePath",
            "value": 4199.167360359259,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 4198.912535139914 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringAssign/1",
            "value": 5.2812549890456735,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 5.28092734841777 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringAssign/8",
            "value": 8.458842190576242,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 8.458248989405837 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringAssign/64",
            "value": 6.354141532015311,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 6.35426123907999 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringAssign/100",
            "value": 6.7056981797523685,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 6.705053543653499 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentitiferAssign/1",
            "value": 8.396537616988574,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 8.395814810299623 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentitiferAssign/8",
            "value": 12.231039699107525,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 12.230455535117713 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentitiferAssign/64",
            "value": 61.75009994821247,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 61.74745213263203 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentitiferAssign/100",
            "value": 101.80889883821334,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 101.81057826919995 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringCompare/1",
            "value": 3.524674667517466,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 3.5242189035404405 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringCompare/8",
            "value": 3.5260271392708007,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 3.5258709235762375 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringCompare/64",
            "value": 3.526357149354625,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 3.526121362820845 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringCompare/100",
            "value": 3.518924602570808,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 3.5185520039444373 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentifierCompare/1",
            "value": 0.3530353937047806,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 0.35299802288362386 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentifierCompare/8",
            "value": 0.3522786859889084,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 0.35225458068262006 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentifierCompare/64",
            "value": 0.35220724321156954,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 0.3522080804161438 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentifierCompare/100",
            "value": 0.3526566954675825,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 0.35261900169123317 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringUnoderedMap/1",
            "value": 4.927987507374915,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 4.927749759594365 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringUnoderedMap/8",
            "value": 7.62924304037523,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 7.628913285767452 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringUnoderedMap/64",
            "value": 7.6327180471078995,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 7.63214743491108 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmStringUnoderedMap/100",
            "value": 7.37962418351885,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 7.379357238101091 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentifierUnoderedMap/1",
            "value": 2.5513207812939354,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2.5509497817370694 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentifierUnoderedMap/8",
            "value": 4.96999252973833,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 4.969761479344554 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentifierUnoderedMap/64",
            "value": 2.4603960709506905,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2.4603795643772437 ns\nthreads: 1"
          },
          {
            "name": "bmIdentifier/bmIdentifierUnoderedMap/100",
            "value": 4.96790595114892,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 4.9675409439349245 ns\nthreads: 1"
          },
          {
            "name": "bmJ2000ToECF/bmJ2000ToECF",
            "value": 2721.01567731028,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2720.875384485874 ns\nthreads: 1"
          },
          {
            "name": "bmLagrangeInterpolate/bmLagrangeInterpolate",
            "value": 74.71077236195435,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 74.70375101901347 ns\nthreads: 1"
          },
          {
            "name": "bmLagrangeInterpolate/bmLagrangeInterpolate2",
            "value": 65.0352271541832,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 65.02672349944366 ns\nthreads: 1"
          },
          {
            "name": "bmLagrangeInterpolate/bmLagrangeInterpolateFixedStep",
            "value": 69.24265114515975,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 69.2353250281859 ns\nthreads: 1"
          },
          {
            "name": "bmNutation/bmNutation_Repeat",
            "value": 2283.429727696927,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2283.0975135170506 ns\nthreads: 1"
          },
          {
            "name": "bmNutation/bmNutation_Cache_Repeat",
            "value": 7.738623778085191,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 7.7380282647649254 ns\nthreads: 1"
          },
          {
            "name": "bmNutation/bmNutation",
            "value": 4945.431502455241,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 4945.009307967761 ns\nthreads: 1"
          },
          {
            "name": "bmNutation/bmNutation_Cache",
            "value": 4984.950425095788,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 4984.826075692988 ns\nthreads: 1"
          },
          {
            "name": "bmNutationSeries/LoadSTK_S",
            "value": 73638.82496939813,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 73634.88756775662 ns\nthreads: 1"
          },
          {
            "name": "bmNutationSeries/LoadIERS_S",
            "value": 70723.43464381748,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 70724.56081989247 ns\nthreads: 1"
          },
          {
            "name": "bmNutationSeries/LoadSTK_X",
            "value": 1372709.9379085463,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 1372654.4673202608 ns\nthreads: 1"
          },
          {
            "name": "bmNutationSeries/LoadIERS_X",
            "value": 1358624.9013157513,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 1358583.16118421 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseInt_LibC_1",
            "value": 27.107895639515363,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 27.108371031490815 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseInt_LibC_2",
            "value": 22.294942943335588,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 22.293507684648166 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseInt_LibC_3",
            "value": 26.422905009168918,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 26.42254551850064 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseInt_StringStream",
            "value": 163.07212872853054,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 163.07437687562742 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseInt_Simple",
            "value": 13.85886672694094,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 13.859080898771886 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseInt_Scanf",
            "value": 86.31618897766005,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 86.31153398499254 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseDouble_LibC_1",
            "value": 104.47803931311965,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 104.47186740057502 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseDouble_LibC_2",
            "value": 88.18995814604456,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 88.1912441100071 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseDouble_LibC_3",
            "value": 91.69352415345811,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 91.68864423466464 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseDouble_StringStream",
            "value": 349.7249772401901,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 349.7089498738604 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseDouble_Scanf",
            "value": 171.78736313063595,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 171.78752583675077 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseFortranDouble_1",
            "value": 116.51723468705184,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 116.51213137193922 ns\nthreads: 1"
          },
          {
            "name": "bmParse/parseFortranDouble_2",
            "value": 87.60305878252022,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 87.59667445590954 ns\nthreads: 1"
          },
          {
            "name": "bmPatchedConic/bmPatchedConic",
            "value": 153345.9019321894,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 153339.50783813346 ns\nthreads: 1"
          },
          {
            "name": "bmPatchedConic/bmHpopTwoBodyMoon",
            "value": 1584300.882575807,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 1584327.9734848484 ns\nthreads: 1"
          },
          {
            "name": "bmPatchedConic/bmHpopFullModel",
            "value": 5197175.911392387,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 5196681.443037973 ns\nthreads: 1"
          },
          {
            "name": "bmPatchedConic/bmMoonEphemeris",
            "value": 988.7341321273524,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 988.6987381777536 ns\nthreads: 1"
          },
          {
            "name": "bmRunTime/bmInitialize",
            "value": 47405222.625002354,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 47403249.5 ns\nthreads: 1"
          },
          {
            "name": "bmRunTime/bmInitialize_LeapSecond",
            "value": 23704.507084391113,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 23703.87084391758 ns\nthreads: 1"
          },
          {
            "name": "bmRunTime/bmInitialize_JplDe",
            "value": 17543.359607130933,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 17543.62784747443 ns\nthreads: 1"
          },
          {
            "name": "bmRunTime/bmInitialize_EOP",
            "value": 28135787.49999936,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 28134232.92857139 ns\nthreads: 1"
          },
          {
            "name": "bmRunTime/bmInitialize_SpaceWeather",
            "value": 2148393.3316325913,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2148122.005102037 ns\nthreads: 1"
          },
          {
            "name": "bmRunTime/bmInitialize_IAUXYSPrecomputed",
            "value": 14270620.533333538,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 14270533.00000001 ns\nthreads: 1"
          },
          {
            "name": "bmRunTime/bmInitialize_SolarSystem",
            "value": 2238830.4213483497,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 2238710.764044948 ns\nthreads: 1"
          },
          {
            "name": "bmRunTime/bmInitialize_Earth",
            "value": 111652.27653928152,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 111630.9777070064 ns\nthreads: 1"
          },
          {
            "name": "bmRunTime/bmInitialize_Moon",
            "value": 155716.00518326845,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 155704.631988153 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmSinCos/0",
            "value": 9.848863807938871,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 9.849025926331176 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmSinCos/1",
            "value": 14.649890848722501,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 14.649272916304989 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmSinCos/7",
            "value": 17.1211456917349,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 17.119807417111247 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmSinCosSeparate/0",
            "value": 9.85710237388036,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 9.857048577104601 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmSinCosSeparate/1",
            "value": 14.574423798638245,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 14.573827969366233 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmSinCosSeparate/7",
            "value": 17.241180028170756,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 17.23951065172597 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmSin/0",
            "value": 9.495286199343532,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 9.494960701878862 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmSin/1",
            "value": 10.945048009569808,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 10.943724752787398 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmSin/7",
            "value": 12.544365461089816,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 12.543528619190857 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmCos/0",
            "value": 8.830082700714948,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 8.829873902775674 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmCos/1",
            "value": 11.44233797039657,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 11.441092406422875 ns\nthreads: 1"
          },
          {
            "name": "bmSinCos/bmCos/7",
            "value": 11.906312431484679,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 11.904734500699705 ns\nthreads: 1"
          },
          {
            "name": "bmStringView/setStringValue",
            "value": 18.97444401191733,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 18.97351223368147 ns\nthreads: 1"
          },
          {
            "name": "bmStringView/setStringConstRef",
            "value": 17.98851941061448,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 17.98803210634107 ns\nthreads: 1"
          },
          {
            "name": "bmStringView/setStringView",
            "value": 15.189618172744238,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 15.18869753784346 ns\nthreads: 1"
          },
          {
            "name": "bmThreadLocal/getStatic",
            "value": 3.3408782654212974,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 3.3406756580210017 ns\nthreads: 1"
          },
          {
            "name": "bmThreadLocal/getThreadLoad",
            "value": 5.629087022742318,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 5.629071727197135 ns\nthreads: 1"
          },
          {
            "name": "bmXYS/bmTheoreticalXYS_IERS2010_Cache_Repeat",
            "value": 5.652225416241964,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 5.65194489992788 ns\nthreads: 1"
          },
          {
            "name": "bmXYS/bmTheoreticalXYS_IERS2010_Repeat",
            "value": 88252.4121976907,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 88240.14216614091 ns\nthreads: 1"
          },
          {
            "name": "bmXYS/bmTheoreticalXYS_IERS2010",
            "value": 147440.37767638612,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 147437.20673920691 ns\nthreads: 1"
          },
          {
            "name": "bmXYS/bmTheoreticalXYS_IERS2010_Cache",
            "value": 147387.29341315493,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 147382.00598802386 ns\nthreads: 1"
          }
        ]
      }
    ]
  }
}