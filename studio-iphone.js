/* Precomputed QR version 5-M matrices, matched to the canonical store links. */
(() => {
  'use strict';
  const matrices = {
  "6787461078": "/imbE/wRjzjQboXa4Lt01TV126RUt67Be1ppB/qqqq/gBb+nAJaWLeUFYutkWl21tBKOC6YpyYWoR3xlnEoZQZRYQ5SO6CtqmtD37i+KaaH8C1/XlWsgv9LE+GnpLXLdrQL7UgWkvpNJmCqtWJlCbzsNV1OFTpZz74CY2/qrrp66v/LvaP8ARRTcb/kysWswUj+XHroh5E/N1q9mTq6LVolvBIFJko/tln3FgA==",
  "6787559121": "/goVK/wRSCSQbrCjJrt1aNb126s1cK7BdIYZB/qqqq/gEpPWAL5m6vvnCAjqYrDEYw7+wLYYDp6gH5/r2J9ohohtxIj/NLrkojOmKTP7ru+vzEOrtYiuh9p5P3Wd5m6sakCgauYp+e84XzS9n4UzVtiDb7fmiYoCKY3pHOcp3j00iSYer/sAQwisa/i+iaqwVCPnGbrRI1+91mzodm6yGZUfBN14VZ/rLp5LgA==",
  "6787609925": "/imbE/wRjTjQbo3a4Lt02DV126TEt67Bc9ppB/qqqq/gB7+nAJaHLeUBIMtkWm+0rBKPkyIpyYCsZ3xlvFMZQZTaQ5SO6ghqmtDX7i+KbeP+C1/GnWsgvtoM+GnpY9LdrTjrUgWkOLNJmCquWJlCTzsNV1OHbJZz7pmY2/q76t66vvjPaP8AXBTcb/kQsWswUi+XHrow5E/N1K9mTq6T3olvBIUJko/pln3FgA==",
  "6787641780": "/mmbE/wTrTjQbpRa4Lt0kDV126Rkt67Be5ppB/qqqq/gBr+nAJaWLeUBIOtkWky1pBKPi6IpyYxmx3xlhg8ZQZQeA5SO7jpqmtDX7i+KbeP8C1/mjWsgvkrM+GntJ1LdrThuUgWkvvNJmCytWJlCTjsNV1PFTpZz7JEA2/q77t66vzoPaP8AURTcb/kSsWswUj+XHrow5E/N1I1mTq6aTolvBEEJko/rFn3FgA==",
  "6788619891": "/i2bE/wRrTjQbp3a4Lt02DV126XUt67Bd55pB/qqqq/gBYynAJaXPeUFYOtkWn+kLBKOg25pyYFup3xllBsZQZQcQ5SO7ghqmtD37i+KaaH+C1/mhWsgvtqE+GngIVLdrTiqUgWkeLNJmCifWJlCbysNV1PHbJZz7omY2/q7qp66vviPaP8ARBTcb/kwsWswUD+XHrog5E/N1q1mTq6bzolvBE1Jko/tdn3FgA==",
  "6792019825": "/vjOQ/wUcccQbrgPtLt078qF26sR4q7BAGGVB/qqqq/gCEFYAJ/TeLS+zTSbpZjgeUfaaF2WNnh/Uikw4D3mvmnLFuHbt7eVZS+jq3rfOg4B9KAzyT5167G/B5YVfieI+ERUrfpZ7YYczXUSp2a9O25YAgQos2mMOd1Njq9AHWFFS6V6PfoAa+skU/pF5CpwXNBpEbrlsR+d1VCZsW6HC9w7BPL2bX/ooyiQgA==",
  "6792393696": "/m2bE/wSjDjQbo3S4Lt0QDV126VMt67Bdx5pB/qqqq/gBZ6nAJaXLeUBYOlkWny9LBKOGyJpyYxmB3xllg8ZQZTeY7SO6itqmtDX/i+KbaH8C1/GlPsgv1LA+GnhZXLdrTA6UgWk/tNJmCqMWJlCTjsNV1OHbpZz7IiA2/qzKp66vv5vaP8ARRTcb/lSsWswUw+XHrog5E/N1o1mTq6LTolvBAFJko/rFn3FgA==",
  "6792827344": "/gpVK/wTaSSQbqmrJrt1tdb126udcK7BfEIZB/qqqq/gE5LWAL5m6vvnSgjqYoDcew7+SDpYDppg35/r8FtohoirhKj/NprkojOHOTP7ru+tzEOKpRCuhkrxP3WcJs6salrsauYpve84XzCcn4Uzd9iDb7ekqYoCK4x5HOcxXj00iGJer/sAUwisa/j8iaqwVDPnGbrBI1+91Gzodm6qgZUfBB14VZ/pLp5LgA==",
  "6794421070": "/k4VK/wRWCSQbrErJrt1Jdb126qVcK7BdIIZB/qqqq/gE4HWAL526vvnSAjqYqLVew7/ULJYDpeqX5/r0htohojrxKj/MqvkojOmKTP7qu+NzEObpYiuh9p9P3WRIi6salp0auYpue84XzKNn4UzdtiDb7ekiYoCK5VpHOcp2n00iOQer/sASwisa/i8iaqwViPnGbrBI1+91kzodm6iEZUfBNU4VZ/vDp5LgA==",
  "6794488304": "/rzOQ/wVQMcQbrCPtLt068qF26qx4q7BBOGVB/qqqq/gCmJYAJ/TeLS6jzabpYjg+Ufa8JnWNnGx8ikw8LzmvmkPNuHbs6SVZS+iq3rfOgwB9KAy2D516yl/R5YROoeI+F6ArfpZ7+YczXMxp2a9Gm5YAgRqsWmMOMRdjq9AGSFFS6+6PfoAf+skU/pH5CpwXtBpEbr1sR+d13CZsW6Hm9w7BLL2bX/qIyiQgA==",
  "6794772046": "/g4VK/wSaiSQbrCjJrt19Nb126qdcK7BdIIZB/qqqq/gEIHWAL536vvnCijqYpDM8w7+wDYYDp8u35/r6otohoivxKj/NrvkojOGKTP7ru2NzEO6pRiuh0J5f3Wd4A6salrhauYpOY84XzKvn4UzdsiDb7fkiYoCKJ1pHOchVn00iaDer/sAUgisa/j8iaqwVRPnGbrRI1+91mzodm6rgZUfBJl4VZ/vrp5LgA==",
  "6795311726": "/vjOQ/wXc8cQbqmHtLt0YsqF26sZ4q7BDCWVB/qqqq/gC0JYAJ/TeLS+jzSbpargeUfacJWWNnD3Mikw0GnmvmmLNuHbs5SVZS+iq3rfOkwD9KAi0L516rlzB5YQeqeI+GxYrfpZqeYczXUip2a9O35YAgRqkWmMO9VVjq9A2SFFS6l6PfoAcuskU/oH5CpwX/BpEbr1sR+d13CZsW6Hi9w7BDb2bX/s4yiQgA==",
  "6795610975": "/koVK/wRWiSQbqirJrt1bNb126mtcK7BfIYZB/qqqq/gEYHWAL5n6vvjSCjqYrDMaw7/UPIYDpaqf5/r+E9ohohrpKj/NKrkojOGKTP7qq+tzEOIrQiuhkK5f3WU4s6samg9auYp+Y84XzC+n4UzdtiDb7ekq4oCKozpHOchXj00ieSer/sATwisa/jeiaqwVzPnGbrRI1+91Ezodm6zEZUfBBE4VZ/tTp5LgA==",
  "6795713307": "/goVK/wTeiSQbrgjJrt14Nb126sdcK7BeMYZB/qqqq/gEaHWAL526vvjCijqYoHUaw7+wH4YDpcg35/r0ttohoip5Kj/MIvkojOHKTP7ru2tzEOKvBiuhkJ5P3Wd4q6sakLwauYpPY84Xzasn4UzVtiDb7ekiYoCKpX5HOcxXj00iWJer/sAWwisa/jeiaqwVBPnGbrRI1+91Ezodm6yiZUfBNV4VZ/vbp5LgA==",
  "6796299594": "/m2bE/wSjDjQbo3a4Lt0EDV126Vst67Bdx5pB/qqqq/gB4+nAJaHLeUBYOlkWky9LBKPi25pyYUsR3xljsYZQZTcQ7SO7hpqmtD27i+KaeH+C1/VlOsgvlKA+GngrzLdrRKvUgWkfpNJmCiMWJlCbysNV1PHbpZz7JEQ2/qjYt66vzivaP8AWRTcb/kysWswUS+XHrow5E/N1o1mTq6TzolvBIFJko/pFn3FgA==",
  "6796729890": "/m2bE/wQvTjQbpRS4Lt0FDV126Xkt67Bdx5pB/qqqq/gB7+nAJaWLeUBYstkWn6kvBKPg64pyYWoR3xlno8ZQZRaY7SO7DhqmtD27i+KaeHeC1/Wnesgv0qM+Gnob7LdrTr6UgWkfNNJmCicWJlCTysNV1OHbJZz7pGY2/qzbp66vr5vaP8AVBTcb/lysWswUT+XHrow5E/N1q1mTq6STolvBElJko/rNn3FgA==",
  "6796910918": "/mnbE/wSnjjQbpzS4Lt0gTV126dct67Bfx5pB/qqqq/gBa+nAJaXLeUBYOtkWl6krBKOk6ZpyYkkB3xllMYZQZQcY7SO6ilqmtDW7i+KbaPcC1/mnGsgv0LIuGntpXLdrTrrUgWkvpNJmC6tWJlCbysNV1OFTJZz7pmY2/qjpt66vvDvaP8AURTcb/kSsWswUz+XHroh5E/N1q9mTq6SzolvBEFJko/t1n3FgA==",
  "6798048163": "/k4VK/wRaSSQbqirJrt1rdb126u9cK7BcEIZB/qqqq/gErDWAL5m+vvnSAjqYqPc4w7/SHJYDpfoX5/r0ptohoir5Kj/MLrkojOHKTP7ru2vzEOIvAiuh9Jxf3WcZo6sanioauYpve84Xza+n4UzVsiDb7ekiYoCKYXpHOcxFj00iOb+r/sATwisa/j+iaqwVgPnGbrRI1+91mzodm66EZUfBNl4VZ/tzp5LgA==",
  "6800187784": "/goVK/wTeSSQbrkjJrt16Nb126utcK7BfAIZB/qqqq/gEqDWAL526vvnCirqYpPNaw7+wHJYDprsX5/r2FZohogvxIj/MKvkojOGOSP7qu+tzEOrtJCuhkI1P3WVIm6samBhauYpf48YXzC+nIUzVsiTb7ekqYoCKITxHOcp3j00iWy+r/sAWwisa/jciaqwVzPnGbrRI1+91G7odm6qCZUfBJV4VZ/pzp5LgA==",
  "6800233450": "/rjOQ/wUU8cQbrCPtLt058qF26up4q7BCGGVB/qqqq/gCnNYAJ/DeLS6jxSbpbjhaUfaaNGWNnB58ikwwHXmvmkPVsHbs4SVZS+iq2rfOgwj9KAjwa516rlzB5YVeOeI+GwUrfpZ76Y8zXcRpGa9Gm5IAgRosWmMOMxFjq9AFWFFS+laPfoAbuskU/on5CpwX8BpEbrlsR+d1VCZsW6HE9w7BHK2bX/sQyiQgA==",
  "6806044403": "/rjOQ/wUQccQbqiPtLt0Z8qF26oZ4q7BCOGVB/qqqq/gClBYAJ/DeLS6jRSbparwcUfa6N3WNnw5Eikw4mDmvmmJVsHbsYeVZS+iq2rfPg4D9KAz0DZ16zG/R5YReseI+GaQrfpZq+Y8zXMhpGa9On5IAgQosWmMOcTFjq9YEWFFSis6PfoAc+skU/pl5CpwXeBpEbrlsR+d11CZsW6GG9w7BHb2bX/oQyiQgA==",
  "6806461390": "/rjOQ/wUYMcQbrmPtLt05sqF26gZ4q7BBGGVB/qqqq/gCkBYAJ/TeLS6zRSbpavg4Ufa8FnWNnT90ikwym3mvmlLFsHbs4WVZS+iu2rfOk4j9KAA0T516ylzB5YduieI+FzZrfpZ7cY8zXMQpGa9Om5IAgRqkWmMOt1djq9QnSFFSqX6PfoAe+skU/oH5CpwXMBpEbr1sR+d11KZsW6Wm9w7BLK2bX/qgyiQgA==",
  "6806471522": "/g4VK/wRWCSQbrirJrt1cNb126u9cK7BeEIZB/qqqq/gEoPWAL5n6vvjSCjqYrPMcw7/yDYYDpasP5/ryodohohrxIj/MqnkojOGKSP7qu2NzEOZvIiuh0qxP3WR7g6sanKoauYp/c8YXzSOnIUzVtiTb7fmqYoCKpRhHOcxEj00ie7er/sAWwisa/jciaqwVwPnGbrBI1+91mzodm6imZUfBJF4VZ/rLp5LgA==",
  "6808798253": "/m2bE/wRjTjQbpVS4Lt0QDV126Rct67Be95pB/qqqq/gBLynAJaXPeUFYOlkWk+trBKPi65pyY2op3xlvB8ZQZTcI5SO7ghqmtDX/j+KbeH+C1/0lOsgv8pEuGnt7bLdrTimUgWk+vNpmCyMW5lCTjsdV1OHbpZz7JGI2/qjJp66v7RPaP8ATRTcb/lwsWswUR+XHrog5E/N1q9mTq6KRolvBMFJko/ptn3FgA==",
  "6814637835": "/vzOQ/wVYscQbqAPtLt0+sqF26ix4q7BCGGVB/qqqq/gCHJYAJ/CeLS+jRSbpYn5aUfa8NGWNnE5MikwyvXmvmnLduHbsYSVZS+Du2rfPg4j9KAT2aZ166m/B5YU/meI+GxIrfpZa6Y8zXURpGa9Om5IAgRqs2mMOtzNjq9AFWFFS626PfoAd+skU/pF5CpwXNBpEbrlsR+d11CZsW6Wi9w7BPK2bX/uAyiQgA==",
  "6817125699": "/vjOQ/wXcccQbqEHtLt0MsqF26qB4q7BCGWVB/qqqq/gCUBYAJ/TeLS+zzSbpargaUfaeFHWNnV70ikw+KTmvmnJFuHbsZWVZS+iu2rfOg4j9KAS2bZ16jn/B5YYvoeI+EwJrfpZK4Y8zXERpGa9O25IAgQqsWmMONXVjq9QHWFFS6NaPfoAeuskU/oF5CpwXMBpEbr0sR+d13KZsW6Hm9w7BPa2bX/q4yiQgA==",
  "6818795908": "/k4VK/wQaiSQbrijJrt1/db126itcK7BfEIZB/qqqq/gEZDWAL53+vvnCCrqYqLF6w7+0DIYDpdsv5/ryhNohoipxKj/NojkojOnKSP7rq2NzEOopACuhko1P3WRrM6salhoauYpva8YXzaunIUzd8iTb7ekq4oCKpVpHOcx2j00iOBer/sATgisa/i8iaqwVSPnGbrAI1+91kzodm66CZUfBJl4VZ/vjp5LgA==",
  "6819135509": "/rjOQ/wVYccQbqAHtLt05sqF26mh4q7BCOWVB/qqqq/gCXNYAJ/SaLS6zTSbpbnh6Ufa6NWWNnmzsikw4DDmvmlLVuHbtaaVZS+iq2rfOkwD9KAQwLZ167GzB5YQsCeI+FYNrfpZb4Y8zXUQpGa9On5IAgRqsWmMOd1Fjq9A0SFFSqtaPfoAeuskU/pl5CpwXcBpEbr0sR+d1XCZsW6OG9w7BHb2bX/ugyiQgA==",
  "6819138224": "/vjOQ/wWYccQbrmHtLt07sqF26gh4q7BBKWVB/qqqq/gCFNYAJ/DaLS+zTSbpYj46Ufb6JmWNn03cikw4OzmvmnJNuHbs6WVZS+ju2rfOkwB9KAByb516zE/R5YYsCeI+GScrfpZr6Y8zXMQpGa9G35IAgQqsWmMOM1djq9AFWFFS6kaPfoAfuskU/pH5CpwXdBpEbrlsR+d1XCZsW6Oi9w7BLL2bX/sYyiQgA==",
  "6819697945": "/vjOQ/wUUscQbqmPtLt098qF26oB4q7BBOWVB/qqqq/gCkNYAJ/TaLS6zxabparp+Ufb8BWWNnnzkikw6HjmvmmLVuHbsaWVZS+iu2rfOgwD9KAg0aZ16rk/B5YcNCeI+EZdrfpZraY8zXMhpGa9G35IAgQqk2mMOs1Njq9YXSFFS626PfoAeuskU/oF5CpwX9BpEbr1sR+d1VCZsW6ek9w7BHL2bX/qYyiQgA==",
  "6819705249": "/mmbE/wTjTjQbp1S4Lt02DV126VEt67Bc9ppB/qqqq/gB6ynAJaGPeUFYutkWm61LBKOG+YpyYkiZ3xlntoZQZSeY7SO6ApqmtDW/j+KaeHcC1/GlWMgvloA+GnsZ1LdrSIjUgWk/vNpmCqPW5lCbisdV1PHTpZz7JEI2/qrLp66vr6PaP8AWRTcb/kQsWswUD+XHrox5E/N1K9mTq6bxolvBMUJko/rNn3FgA==",
  "6820106548": "/imbE/wTvjjQbpRS4Lt0hTV126XUt67Bd55pB/qqqq/gBpynAJaHLeUFIstkWl+lLBKPmyIpyYVmJ3xljFcZQZTeI5SO7ghomtDW/j+KaaPcC1/nhXMgvlJAuGnlI3LdrTj3UgWkOvNpmCy9W5lCbisdV1OFbpZz7ZGQ2/qrbt66v3rvaP8AVRTcb/kysWswUz+XHrox5E/N1K9mTq6TRolvBA0Jko/rNn3FgA==",
  "6820304462": "/imbE/wSrDjQbp1S4Lt02DV126Tkt67Bex5pB/qqqq/gBpynAJaXLeUFIstkWk+8rBKOAyopyYCih3xlhksZQZSaI5SO6AhomtD37j+KaaH8C1/llGMgv9IAuGnpKVLdrRKuUgWkePNpmCqtW5lCTisdV1OFbpZz7oGQ2/q75p66v3ZvaP8AWBTcb/kysWswUx+XHrow5E/N1o9mTq6LVolvBI0Jko/ptn3FgA==",
  "6820775927": "/vzOQ/wXYscQbrGHtLt0s8qF26qx4q7BCOGVB/qqqq/gC2NYAJ/TeLS6zTSbpZj5YUfbeFWWNnG9Mikw4OTmvmlLFsHbt4eXZS+iu2rfPkwj9KAz0TZ166E/B5YQcqeI+GZIrfpZq8Y8zXUxpGa9G35IAgRos2mMOsXNjq9ImSFFS+8aPfoAY+skU/pF5CpwXfBpEbr1sR+d11CZsW6Xi9w7BD72bX/soyiQgA==",
  "6820778195": "/m2bE/wRrTjQbpzS4Lt0HTV126VUt67Bex5pB/qqqq/gB5ynAJaXLeUBIutkWm28NBKPGy5pyYWmp3xlhscZQZTcQ5SO6jpomtDW7j+KaeHeC1/mhesgvtKIuGnsY7LdrRK2UgWkuNNpmCifW5lCbisdV1OFbpZz7pkY2/qr7t66vvRPaP8AXRTcb/kQsWswUS+XHrow5E/N1q1mTq6bzolvBE1Jko/rdn3FgA==",
  "6821770165": "/i2bE/wRvTjQbpxS4Lt0hTV126VEt67BfxppB/qqqq/gB6ynAJaXLeUFYutkWk29NBKOGyppyY1uR3xlhlMZQZTaQ5SO7ChomtDW/j+KbaP8C1/Ejesgv9rIuGns6dLdrTBnUgWkerNpmCydW5lCTzsdV1OFbpZz7oAY2/qj7t66vziPaP8AVRTcb/kQsWswUi+XHrow5E/N1o9mTq6SVolvBM0Jko/vFn3FgA==",
  "6823566932": "/koVK/wSeCSQbrEjJrt14Nb126u1cK7BeAYZB/qqqq/gE7LWAL5m6vvnSijqYqPUcw7/wPZYDpOo35/r6kJohohrpIj/MIvmojOnKSP7ru2tzEOatZCuhkqxf3WdYA6sanhpauYp+a8YXzKPnIUzd9iTb7ekq4oCKpVpHOcpEj00iCI+r/sARgisa/j8iaqwVQPnGbrBI1+91mzodm6yGZUfBFU4VZ/v7p5LgA==",
  "6823844166": "/gpVK/wRaSSQbqkrJrt1Mdb126gVcK7BdIYZB/qqqq/gE4LWAL526vvnSgjqYpPFYw7+WP5YDpKk/5/r4BNohohvpIj/NpnmojOnOSP7qq2NzEOIpACuh1o9f3WVbA6salC0auYpO88YXzasnIUzdtiTb7fkiYoCKIXpHOchWj00iSR+r/sARgisa/jciaqwVxPnGbrBI1+91mzodm6rEZUfBJ14VZ/rzp5LgA==",
  "6824098747": "/vzOQ/wVYccQbqiPtLt098qF26gB4q7BAGGVB/qqqq/gCWJYAJ/SeLS+jzabpbj5+Ufa4NWWNnU90ikw0m3mvmkPFsHbt7WXZS+ju2rfOgwB9KAhyL516iF7R5YROueI+H7QrfpZKYY8zXUzpGa9G35IAgQokWmMO9VVjq9QXSFFSyd6PfoAZuskU/pF5CpwXPBpEbr1sR+d13CZsW6Xk9w7BHb2bX/oYyiQgA==",
  "6825758988": "/imbE/wQvTjQbpVS4Lt0xTV126R0t67Bd5ppB/qqqq/gBI2nAJaWLeUBYstkWl+tpBKOG+ppyYRsh3xllEcZQZRcI5SO6CpomtD37j+KbeH+C1/nnWsgvloMuGng6fLdrRr2UgWk+tNpmCiuW5lCbjsdV1OFbJZz74iY2/qz6t66vjAPaP8ATBTcb/kSsWswUj+XHroh5E/N1K1mTq6STolvBEUJko/vFn3FgA==",
  "6826415429": "/vjOQ/wXcMcQbqmPtLt098qF26oh4q7BDKGVB/qqqq/gCWBYAJ/CeLS6zTSbpanweUfaYB2WNnD7Eikw+LTmvmnPFsHbs5WXZS+iq2rfOgwj9KAzyLZ167k3B5YZuEeI+ETRrfpZb4Y8zXUApGa9Om5IAgRokWmMOd1Fjq9YnWFFSq+aPfoAa+skU/pl5CpwXsBpEbr0sR+d11CZsW6HC9w7BH72bX/sYyiQgA==",
  "6826941663": "/riOQ/wVQccQbqiHtLt0+8qF26ih4q7BCOGVB/qqqq/gCFBYAJ/SeLS6jzSbpYvgcUfa8NHWNni/sikw0CnmvmkPNsHbs7SXZS+iu2rfOgwD9KAzyT516jl7B5Yc+geI+HYArfpZLcY8zXEgpGa9Gm5IAgQqsWmMOcXVjq9QkWFFSukaPfoAfuskU/pl5CpwX+BpEbrlsR+d1VCZsW6fg9w7BLr2bX/uoyiQgA==",
  "6826991814": "/vyOQ/wWcccQbqiHtLt0csqF26m54q7BCOGVB/qqqq/gCXBYAJ/SeLS6jRabpbvgeUfbaJWWNnn1Eikw+CHmvmlNNsHbs6aXZS+Du2rfOkwj9KAAwT516yFzB5YU8keI+GTBrfpZb+Y8zXMjpGa9Gn5IAgQqk2mMOt3Njq9IEWFFSmdaPfoAe+skU/on5CpwXtBpEbrlsR+d13CZsW6Wm9w7BP62bX/q4yiQgA==",
  "6829238551": "/koVK/wSWySQbrCrJrt16db126m1cK7BcAYZB/qqqq/gErDWAL53+vvjCCjqYoHV+w7+QLIYDp6kn5/r8FpohoivhIj/NKjmojOGOSP7qu+PzEOItIiuh1p5f3WcbM6sanp8auYpua8YXzKNnIUzdtiTb7ekiYoCK5XhHOchnj00iWKer/sAQgisa/i+iaqwVyPnGbrRI1+91kzodm6rAZUfBNk4VZ/v7p5LgA==",
  "6829816144": "/k5VK/wTWSSQbrkrJrt1adb126qNcK7BcIYZB/qqqq/gEJDWAL53+vvnCijqYqDcaw7/ULYYDpLs/5/r+l9ohoiv5Ij/NpnmojOmKSP7qq+NzEOqvRCuh8L1f3WVbG6sanpkauYpOc8YXzKPnIUzV8iTb7emqYoCKpRpHOchlj00iCi+r/sATwisa/i8iaqwVzPnGbrRI1+91mzodm6zgZUfBNF4VZ/tbp5LgA==",
  "6830896466": "/kpVK/wQeSSQbrkrJrt1Ndb126otcK7BdAIZB/qqqq/gEoDWAL526vvjCgrqYpDM6w7+UP4YDp8m35/r6BNohojrpKj/NKnmojOmOSP7ru2NzEOJvZCuh0K1f3WU7A6sakJ1auYpe48YXzKenIUzdsiTb7ekiYoCKZXhHOch0n00iGLer/sASwisa/j8iaqwVRPnGbrBI1+91kzodm6jEZUfBBV4VZ/pTp5LgA==",
  "6830901901": "/vyOQ/wUQccQbqmHtLt0t8qF26oh4q7BBKGVB/qqqq/gC3NYAJ/TeLS+jzSbpang+Ufb4F3WNni18ikw0jnmvmlLduHbs6SXZS+Cq2rfPkwj9KAQwL516qE/B5YU8CeI+HRdrfpZ7eY8zXUTpGa9G35IAgRqs2mMO8RNjq9ImSFFSuGaPfoAY+skU/pl5CpwXMBpEbr1sR+d13CZsW6Wm9w7BPr2bX/ooyiQgA==",
  "6830919010": "/k5VK/wSaSSQbqgjJrt1/db126u1cK7BdAIZB/qqqq/gEKDWAL5n6vvnSijqYqPNaw7+2LIYDpKon5/r6MJohohtpKj/MJjmojOGOSP7qq2PzEOotIiuhsK1P3WZbm6sangsauYpe48YXzSfnIUzVtiTb7fmqYoCK4TpHOch1n00iKger/sAQwisa/i8iaqwViPnGbrBI1+91kzodm66CZUfBNE4VZ/vzp5LgA==",
  "6832183767": "/g4VK/wSeSSQbrkjJrt1odb126sVcK7BdAIZB/qqqq/gE7LWAL5n6vvnCirqYoDdaw7/UH5YDpdqv5/r2h5ohojt5Kj/MLnmojOHKSP7qq+tzEOqrJiuhkoxP3Wd4m6samj0auYpv+8YXzCvnIUzVsiTb7fmiYoCKpzxHOcxFj00iCj+r/sAWwisa/i+iaqwVhPnGbrRI1+91kzodm6qEZUfBBV4VZ/vjp5LgA=="
};
  const catalog = document.querySelector('ul.catalog');
  if (!catalog || !window.HTMLDialogElement || document.getElementById('studio-phone-dialog')) return;

  const style = document.createElement('style');
  style.textContent = `
    .studio-code-button { display:none }
    @media (min-width:720px) and (any-pointer:fine) {
      .catalog .studio-code-card { position:relative }
      .catalog .studio-code-card > a { padding-right:47px }
      .catalog .studio-code-button { position:absolute; right:3px; top:50%; transform:translateY(-50%); display:grid; place-items:center; min-width:36px; min-height:36px; padding:0; border:1px solid #92b2ac; border-radius:9px; color:#204e47; background:#f6f8ee; font:700 12px/1 system-ui; letter-spacing:.04em; cursor:pointer }
      .catalog .studio-code-button:hover,.catalog .studio-code-button:focus-visible { color:white; background:#204e47; outline:2px solid #5c998c; outline-offset:2px }
    }
    #studio-phone-dialog { box-sizing:border-box; width:min(91vw,360px); max-height:92vh; overflow:auto; padding:26px 24px 20px; color:#152f2a; background:#fffdf4; border:1px solid #98aaa2; border-radius:20px; text-align:center; box-shadow:0 20px 80px #08171366 }
    #studio-phone-dialog::backdrop { background:#102824ad }
    #studio-phone-dialog h2 { font:600 26px/1.15 Georgia,serif; margin:10px 1em 8px; letter-spacing:-.025em }
    #studio-phone-dialog p { font:15px/1.45 system-ui; margin:8px 0 16px }
    #studio-phone-dialog canvas { display:block; width:min(100%,225px); height:auto; margin:0 auto 14px; border:1px solid #cbd2c5; border-radius:5px; background:white; image-rendering:pixelated; box-sizing:content-box }
    #studio-phone-dialog a { display:block; width:fit-content; margin:auto; color:#18544a; font:600 14px/1.4 system-ui; text-decoration:underline; text-underline-offset:3px }
    #studio-phone-dialog button { display:block; margin:18px auto 0; padding:9px 20px; border:1px solid #6e8880; border-radius:8px; background:#f5f4e9; color:#193e35; font:600 14px/1.3 system-ui; cursor:pointer }
  `;
  document.head.append(style);
  const dialog = document.createElement('dialog');
  dialog.id = 'studio-phone-dialog';
  dialog.setAttribute('aria-labelledby', 'studio-phone-title');
  dialog.setAttribute('aria-describedby', 'studio-phone-help');
  dialog.innerHTML = '<h2 id="studio-phone-title"></h2><p id="studio-phone-help">Point your iPhone camera at the code to open the App Store.</p><canvas width="315" height="315" aria-hidden="true"></canvas><a>Open the App Store link</a><button type="button">Close</button>';
  document.body.append(dialog);
  const canvas = dialog.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dismiss = dialog.querySelector('button');
  dismiss.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  function showCode(name, id) {
    const bytes = atob(matrices[id]);
    const side = 37, quietZone = 4, pixelSize = 7;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#000';
    for (let y = 0; y < side; y++) {
      for (let x = 0; x < side; x++) {
        const bit = y * side + x;
        if (bytes.charCodeAt(bit >> 3) & (128 >> (bit % 8))) {
          ctx.fillRect((x + quietZone) * pixelSize, (y + quietZone) * pixelSize, pixelSize, pixelSize);
        }
      }
    }
    dialog.querySelector('h2').textContent = name;
    dialog.querySelector('a').href = 'https://apps.apple.com/app/id' + id + '?pt=129123876&ct=studio-qr-handoff&mt=8';
    dialog.showModal();
    dismiss.focus();
  }

  for (const anchor of catalog.querySelectorAll('li[data-category] > a')) {
    const url = new URL(anchor.href);
    const id = url.pathname.split('/').pop().replace(/^id/, '');
    const name = anchor.querySelector('strong')?.textContent;
    if (url.hostname !== 'apps.apple.com' || !matrices[id] || !name) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'studio-code-button';
    button.textContent = 'QR';
    button.title = 'Scan with your iPhone camera';
    button.setAttribute('aria-label', 'Scan to open ' + name + ' on iPhone');
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => showCode(name, id));
    anchor.parentElement.classList.add('studio-code-card');
    anchor.after(button);
  }
})();
