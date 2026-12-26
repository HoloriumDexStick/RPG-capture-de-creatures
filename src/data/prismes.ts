// Robes prismatiques : pour chaque espèce, ses couleurs maîtresses et ce qu'elles deviennent (« de>vers » ; une couleur seule ne bouge pas et protège sa zone).
// Choisies à la main, une même idée par lignée. Le calcul (render/prisme.ts) garde les ombres, les reflets, les contours et la lumière propre du dessin.
const T = `Mousselin ca8351>efe0ec 4a7727>b83c74 8db731>f58cb8
Sylvandre a96449>c4b0d8 447825>b83c74 f1e1cc>fdf2f6 8db731>f58cb8
Cervorêt f6dec0>fdf0f4 20493f>7a2650 87bd2d>f77fb0 8e5430>8a7a92
Tisonnet 923f29>3d4a78 f5bb89>d8e2f0 f16509>3fb8ff
Forgolin 693d39>3a4266 e7b58d>cfd8e8 d2410c>2468e0 f9900f>46b4ff fde754>c8f4ff
Pangoforge 9c4e30>3f5a9a 4b3a37>33384e f04707>1f7cf0 fcca2c>b4f0ff fa7d09>45b0ff
Lotlune 80a1e4>f6cf6c b46cd4>f2683c fbc0da>ffd8b8
Nagelune 4167b7>f0a828 9d6bd6>f0503c ced0dd>fff0d0 ec9ee0>ffa080
Sélénageoire 554aac>d8403c c6a1d5>ffb45a faf0e1
Grignotin d29c73>b8c4d8 a0552f>5a6a90 8fa942>f08a3c
Loirgueil a95f38>6a7aa0 ebc49d>dfe6f2 8fa942>f08a3c
Sylvaïeul a9734d>8a92a8 9d351e>d8a024 ebc49d>e4e9f4
Plumiau 2f809b>e8a22c faecd5>fff6dc e06724>c84a6a
Girouaile 318fa3>e0982a f96a41>3a7ae0 f6edd2 6c7877
Zéphalcon 29567b>c02a38 e8e4e1>fff0d0 61d8dc>ffc83a
Chenillume eea63f>f07ab0 377963>5a4a9c 95b15e>a88ad8 fdd447>ffd0e8
Cocolampe 80a178>9a86cc fae870>ffc4e0 69553e>5a4a6a cc7f39>e0689c
Solombelle d55239>2f6fd0 fcb143>6fd0f5 fdf7e1 778c4c>5f7ab0 6e5935>4a5a80
Lunombelle 7963b8>2f9a86 ebcfde>d8f5e0
Têtarseau 874c2f 559fd6>f0b040 a1aab7 536e38>c05a8a
Crapuisard 7c6c65 3478a0>d0962c b5554b>4a7a9c
Champidou e9c9a2>f0e8f4 dc515a>3f9fd8 865945>6a6a90 686628>4f9a8a
Mycélion caa281>c8c4dc a32841>2a5fb0 5c561c>3a7a74
Louvio 4b3a6a>8fa6d6 cab4c0>f2f7ff fae2bd>a8ecff a56d1b>3aa8d8
Vesperoup 4a3b74>8aa4d8 cdb495>eef6ff
Hiboulette 8a68ab>4fa88e f7ddc9>eef8e2 e7951e
Cadranuit 583c83>1f6f60 f4d5bd>f2f6dc d09238 a9829e>7ab8a0
Coquiluit c2d2ba>f4c4dc dd6e3c>6a5ad0 feefa1>c8e8ff 819247>e0689c
Limaphare 496b97>c0608c ebd5d0 484a49 c43e3f>4a50c0 a5713c
Marcaillou a86b4b>8a90b4 797881>3a3f5c f4a0a0>ffc0d0
Sangliroc 6c4f47>5a6390 ccb6b6>e8ecff c7775f>48dcff
Sanglacial dae8f1>fbd9e6 414f7d>7a3a6a 47add7>f06aa8
Abeillon fab32b>5ac8f0 feeca8>e4f8ff 613221>2c3a6a
Ruchelle fbbb50>6ac4f0 aa5323>2f62a8 feeca8>e4f8ff
Suiechat 5f4f5f>b0a8bc f7801e>30d8a0 804641>5a8a88
Fumatou 8d7f98>dcd8e6 e86c27>30d0a0
Cabrioche f2d3b2>ece6fa 885546>6a4a9a 613d3a>4a3478 cc9669>f0c04a b97f57>8a68b4 b2694c>8260ac
Spiroc 6b6c80>5a3f8c 5b6776>5a3f8c fbeedd>fbf6ff deb791>ffd45a b69883>c8922c b08160>c08020 95715e>9a641c b8bdb9>c8c0dc 3f9a98>ff8ad0
Chuchauve 7b5c9c>e08a3c fb96bb>ffe08a ead2ca>fff4e0
Murmurion 524170>e08a3c 413561>b8642c 32274f>8a4424 392e58>a05428 493b69>cc7834 2a2045>5a2a20 aca6c2>fff0d0 c7c7da>fffaf0 494a76>c8742c 597194>ffd45a 877297>f4b878
Taupignon 70575d>d4ccda c17521>4a86c0 c3b4b2>f8f2f6 57acb0>ff5a7a
Foretaupe 614b48>c8c2d0 b76a34>3f7ab8 57acb0>ff5a7a
Quartzille 7da6ea>8adcb0 f2d9e9>f4ffe8 fb7bb8>ffb63c
Prismosaure 434f88>1f6a5a fbbcc7>ffe6a0 ed548a>f0981c 5f345e>7a5a20
Scaraboule fac35a>d0d8f0 2e717f>9a3464 75472b>5a4a6a 9ddbb6>ffb0c8
Scarasol cd7f26>a0b0d0 832522>2a3f8a 426e73>8a3a6a f9d16a>e8f0ff
Gerboisable f8cc91>c9d8ee 7c4f42>56608a 76c5c2>ffb070 af2a33>2f9a6a 22465b>a04a2a
Chacirage cf465a>2f9ac0 f88436>7ae8d8 602753>2a3a80
Cactipic 58ad61>f08ab8 fc8fb1>ffd23c f6e4ba 413b29
Saguerrier 2d7159>f09ac0 216858>e080ac 155d56>c86494 0c4f4f>a84878 083f44>86345e 082830>54203e ddb57e>ffd23c edd9bb>ffe894 fbf5ea 604739>a86a20 876c55>c89030
Sabrelin dea35f>8cc898 efe3d4>f4f8ec a51332>7a2a9a
Cobrazier c53113>1fa860 fab64c>a8f080 fcd216>e8ffb0
Pincoffre efad3d>d0d8e8 8b492e>3f5a8a e76045>4aa8e8 5c791f>c0508a
Crabastion ceb7a1>ece0d4 af6823>c0c6d4 3a4a74>982c40 584e48 465b1e
Médusine 97d2f6>ffe08a b1adf9>ffb878 fc95b7>ff7a5a fdf2ee fabf40>6ad0e8
Médorage 52587d>8c405c fbcd19>6af0ff fefdf5 72551a>2a7a9a
Hippocorail fd8272>6a8af0 fbd1b1>e0e4ff 75173f>2a2a80 65722f>3a9a8a
Poulalgue 8fb99a>f0d890 f87680>7a8af0 459c97>e0a040 f7d0ba>e4e4ff 9c79aa>b09ab0
Chevalgue 758d34>e8b040 256c77>3a44a8 d74241>ff8ad0
Lanterlotte 7d67a4>4a9a6a 96d8dd>d8f08a f78bc3>ffc050
Lanterreur 8c2341>1f7a5a 927799>7aa088 e6eebb 70e7e1>ffe060 fdd370>b0ff8a
Abyssaire 601f38>1a5a4a c68d7c>8ac8a0 335d6c>a89a30
Tortîlot 5faa8e>e8a88a 83c956>ff9ac0 f9d185>fff0d8 905232
Archipelte 565865>8a5a50 4d6d34>d05a90 d2c7b2>f4e6dc dda948
Roselane 627532>c0487a f0e7d0>fff0f4 643a1c>5a3a5a
Vasouille 8e9349>5a9ac0 704230>4a3a6a e0939b>ffd860
Alligorge 346766>3a5aa8 7d543f>4a4472 9a5e91>e0a040 efd792 97aa37>5ac0b0
Libellame 9dacb3>f0c8d4 a8832d>b0b8c8 2c6a50>a82848
Follette b874d7>4ac8b0 fdb9cc>c0f8d8 fae6d2>f4fff0 ad6f48
Feufollaire 443265>1f4a48 b044ec>30e8a0 613c3b ad97ad>c8d8c8 f173e2>a8ffd0
Nénufée 5f7734>4a7aa0 e87c94>f0c040 fddbcc>fff4c8
Lotusine f3b6b2>ffe49a 4b8643>3a78a8 b5bd5f>9ad0e0 9e4d71>d07a20
Veaulcan 99705f>b0b4c8 e1581a>b050f0
Taurogne 922314>5a2a9a 4d3e3c>44445c f44604>a040ff fb8f09>e0a0ff
Fourmilave 803f30>8a90a8 eb5e19>40a8f0
Flambrose d52b3e>2a9ad0 fca531>9af0e0 9b9f9e
Manchotte f9e9da 56577a>b0703c c4343c>2f8a5a f37712>ffc040
Empergel e5dee3 4c5181>8a5a30 1459b5>c03a7a 5abfe4>ffa0b0 fcbf54>ffe080 794ce4>f07a30
Lapivre f7f1f7>ffe9b8 98b8fb>f5a03c
Lièvrost e4f1fa>fff6e0 cdd4e8>ffe8c0 a4c9fa>ffb84a 919fcc>e8b888 807f9f>c88a60 656a94>a06844 545b87>865038 444b79>6c3c30 25284b>40201e 334056>5a3028 496fd4>f08020
Mammouflon dda27e>a8c4e8 88503a>5a6a9a
Mastoneige 63524a>4a6aa0 e8e9f5>ffeef4
Renardore f6f3f3>ffe795 d5d8ea>f4c24e a2a8d3>d4902c 6172b4>b86a24 373b6a>7a3416 101538>3c1408 54ccb4>fff6cc b17ebb>ffcf56 795ab1>f0a030 5896b7>ffe08a 2a668f>d08420 3a4597>b0621a d89a3c>c8501e
Furéclair 347684>c05a3a f8e3bb f0cb3a>5ae0f0
Tonnermine 4b415f>8a2f2a fbca57>5adcf4 ddd1cc 7e5d42>2a7a90
Cervolant ecd0ab>e0e4ee 76502d>5a5a70 d49229>c0a0d8 4f6d80>4a9a5a 9f312e>7a3ab0
Gravelin ba9e81>8a9ab8 69771d>d08a2c
Mégalourd 67574c>5a6a88 747d27>c8782a 219689>f05a7a
Tictaquin bb8528>b8c0d0 f8e3c3 9e1e1b>2a55b8
Horlogarde 87592d>98a4b8 7c1c20>1f3f9a
Encrelet 493b77>b03a5a dfd8e3>ffe8e0
Calligrieuvre 8e3c42>2f8a90 3e3246>24405a d7933c>e8e8f0 edd1b3>d0f0e8
Somnours fef2f3>fff6dc fdafb6>a0d8c0 dec7f5>ffd890
Nébulours 3a327a>14606a b09ec4>a8d8c8 8e49ca>1fa890 df62ca>9af080 f6c785>ffe8a0
Masquerin 9c2539>2a8a5a ead7c0 4a5284>8a3aa0 bf7f1f>c0c8d8 602d48>2a4a50
Vouivreau 82ade6>54c49a 7ca8e4>54c49a 5d87ca>34a07e 4b6eab>248068 303d65>14504a b1dfd4>ffe08a b3ceee>a0ecc8 f6ebe0>fff6dc e8a030
Vouivrage 3451a3>188068 3e64b2>28a07e 304791>14705c 182251>0a3a38 293b7e>105a4e 97abb7>a8d8c0 fba939>ffd45a f9752b>e8a020 fad882>fff0a8 dcdac9>fff4d8 6f3e31
Tempestriel 24285b>0e4a44 253278>147060 2f4080>1c8a70 676fa4>8ad0b8 4c4a6f>4a9484 1b1a36>0a2c30 a69eba>c8f0dc a0b3e2>a8f4d4 efe3db>fffaf0 d0b28c>ffd45a d7cac4>f4f0dc a0919a>a8c8b4 6a5557>8a6430
Aubelyre fadecf>d8e8fa b87e82>6a8ad8 e09e4e>c8d0e4 789567>a070c8
Zénithar e28d27>3a8ae0 fae1bd>eef4fc c4370b>1f3fb0
Vesprelle e1a368>8ae0c8 6a2c6c>1f5a80 ca4639>2fb0a0 512b24>24405a
Minuitaure 151528>1e1a24 1c1c33>2a2430 423c5c>8a1f38 2d2a4b>3a2c3e 666578>c08a30 838395>e8b84a 9f99a6>ffe08a c6bfc6>fff4cc 8aa0c1>ffd870 464f72>a86f20 535060>9a6a24
Chronimbe ddc7b0>f4dce8 434051>8a2f60 a18037>c0c8dc
Nageombre 302e73>8a2a52 28235b>6a2048 353d8a>b03e62 4450a4>d85a74 5368bd>ea7480 6286d7>f79a88 73a8ec>ffb898 8acdf7>ffd8a8 aaf6fc>fff0a8 53dee9>ffd050 9eb8da>e6c4bc bcd0e7>f4dcd0 e3f2f8>fff6ec e6b449>6fd8e8`;
export const PRISMES: Record<string, [string, string][]> = Object.fromEntries(T.split('\n').map(l => { const [n, ...p] = l.split(' '); return [n, p.map(q => { const [a, b = a] = q.split('>'); return [a, b]; })]; }));
