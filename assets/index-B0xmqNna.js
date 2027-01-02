(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var x=new Map;function M(e,t){let n=document.createElement(`canvas`);n.width=16,n.height=16;let r=n.getContext(`2d`);for(let n=0;n<e.length&&n<16;n++){let i=e[n];for(let e=0;e<i.length&&e<16;e++){let a=t[i[e]];a&&(r.fillStyle=a,r.fillRect(e,n,1,1))}}return n.toDataURL()}function P(e,t,n,r){let i=document.createElement(`canvas`);i.width=16,i.height=16;let a=i.getContext(`2d`);return a.fillStyle=t,a.fillRect(2,2,12,12),a.fillStyle=e,a.fillRect(2,2,12,4),a.fillStyle=n,a.fillRect(10,6,4,8),r&&r(a),a.strokeStyle=`rgba(0,0,0,0.55)`,a.lineWidth=1,a.strokeRect(2.5,2.5,11,11),i.toDataURL()}function mo(e,t,n,r){return M(e===`pickaxe`?[`................`,`.....LLLLLL.....`,`...LLHHHHHHDD...`,`..LHHDDDDDDHH...`,`..HD......sHD...`,`.........sS.D...`,`........sS......`,`.......sS.......`,`......sS........`,`.....sS.........`,`....sS..........`,`...sS...........`,`..sS............`,`..S.............`,`................`,`................`]:e===`axe`?[`................`,`......LLLL......`,`.....LHHHHD.....`,`....LHHHHHHD....`,`....LHHHDDsH....`,`.....DDD.sS.....`,`........sS......`,`.......sS.......`,`......sS........`,`.....sS.........`,`....sS..........`,`...sS...........`,`..sS............`,`..S.............`,`................`,`................`]:e===`shovel`?[`................`,`..........LLL...`,`.........LHHHD..`,`.........LHHHD..`,`.........sHHH...`,`........sSDD....`,`.......sS.......`,`......sS........`,`.....sS.........`,`....sS..........`,`...sS...........`,`..sS............`,`..S.............`,`................`,`................`,`................`]:[`................`,`............LL..`,`...........LHD..`,`..........LHD...`,`.........LHD....`,`........LHD.....`,`.......LHD......`,`...D..LHD.......`,`....DLHD........`,`.....DD.........`,`....sS.D........`,`...sS...D.......`,`..sS............`,`..S.............`,`................`,`................`],{".":null,S:`#6b4423`,s:`#8c5a2b`,H:t,D:n,L:r})}function i(e){if(!e)return``;if(x.has(e))return x.get(e);let t=``;switch(e){case 1:t=P(`#5cb846`,`#865934`,`#6b4527`,e=>{e.fillStyle=`#4da33b`,e.fillRect(2,5,12,2)});break;case 2:t=P(`#865934`,`#754c2b`,`#634124`,e=>{e.fillStyle=`#57361c`,e.fillRect(4,5,2,2),e.fillRect(9,9,2,2)});break;case 3:t=P(`#8f8f8f`,`#787878`,`#636363`,e=>{e.fillStyle=`#555555`,e.fillRect(4,6,4,1),e.fillRect(7,10,5,1)});break;case 4:t=P(`#f2dfa4`,`#e6d08e`,`#d6be7a`);break;case 5:t=P(`#b88c56`,`#6b4423`,`#523217`,e=>{e.fillStyle=`#472c15`,e.fillRect(5,6,1,8),e.fillRect(9,6,1,8)});break;case 6:t=M([`................`,`..G.gG.Gg.G.g...`,`.gG.GGg.GG.gG...`,`..GG.gGG.gGG....`,`.G.gGG.GG.g.G...`,`.GG.G.gG.GGG....`,`..gGG.GGg.GG....`,`.GG.gGG.GG.gG...`,`..GG.G.gGG.G....`,`.g.GG.GG.gGG....`,`.GG.gGG.GG.g....`,`..gGG.gGG.GG....`,`..G.gG.GG.g.....`,`...g.G..g.......`,`................`,`................`],{".":null,G:`#2f7d24`,g:`#49a637`});break;case 8:t=P(`#4a4a4a`,`#2e2e2e`,`#1a1a1a`,e=>{e.fillStyle=`#111`,e.fillRect(4,5,3,2),e.fillRect(8,9,3,3)});break;case 9:t=P(`#858585`,`#787878`,`#636363`,e=>{e.fillStyle=`#1a1a1a`,e.fillRect(4,5,3,2),e.fillRect(9,8,3,3),e.fillRect(5,10,2,2)});break;case 10:t=P(`#858585`,`#787878`,`#636363`,e=>{e.fillStyle=`#d8af93`,e.fillRect(4,5,3,2),e.fillRect(9,8,3,2),e.fillRect(5,10,3,2)});break;case 11:t=P(`#858585`,`#787878`,`#636363`,e=>{e.fillStyle=`#4ee2ec`,e.fillRect(4,5,2,2),e.fillRect(10,7,2,3),e.fillRect(5,10,3,2)});break;case 12:t=P(`#c78d4a`,`#a36b2c`,`#82521e`,e=>{e.fillStyle=`#5c3814`,e.fillRect(5,2,1,4),e.fillRect(9,2,1,4),e.fillRect(2,6,12,1),e.fillRect(5,8,5,4)});break;case 13:t=P(`#888888`,`#737373`,`#5c5c5c`,e=>{e.fillStyle=`#181818`,e.fillRect(4,6,7,2),e.fillRect(4,10,7,3),e.fillStyle=`#ff7b1c`,e.fillRect(5,11,5,2)});break;case 14:t=P(`#949494`,`#7a7a7a`,`#5e5e5e`,e=>{e.fillStyle=`#474747`,e.fillRect(2,6,12,1),e.fillRect(2,10,12,1),e.fillRect(6,6,1,4),e.fillRect(10,10,1,4)});break;case 15:case 101:t=P(`#cfa05e`,`#ba8643`,`#9e6f33`,e=>{e.fillStyle=`#805724`,e.fillRect(2,5,12,1),e.fillRect(2,9,12,1),e.fillRect(7,6,1,3)});break;case 16:t=P(`#8c663e`,`#3d2817`,`#2b1b0e`);break;case 17:t=P(`#2d5c3e`,`#20472e`,`#163321`);break;case 18:t=P(`#d9c99e`,`#ece9e1`,`#d6d2c7`,e=>{e.fillStyle=`#2b2b2b`,e.fillRect(4,7,3,1),e.fillRect(8,10,3,1)});break;case 19:t=P(`#6abf4b`,`#52a336`,`#3d8524`);break;case 20:t=P(`#b8602c`,`#757067`,`#5c5850`);break;case 21:t=P(`#809e36`,`#678227`,`#51691c`);break;case 22:t=P(`#ffffff`,`#865934`,`#6b4527`,e=>{e.fillStyle=`#edf5f7`,e.fillRect(2,5,12,2)});break;case 23:t=P(`#ebda9e`,`#dec987`,`#cfb976`);break;case 24:t=P(`#94908c`,`#7d7975`,`#635f5c`);break;case 25:t=M([`................`,`..BBBBBBBBBBBB..`,`..B..........B..`,`..B.WW.......B..`,`..B.W........B..`,`..B..........B..`,`..B..........B..`,`..B..........B..`,`..B..........B..`,`..B..........B..`,`..B.......W..B..`,`..B......WW..B..`,`..B..........B..`,`..BBBBBBBBBBBB..`,`................`,`................`],{".":null,B:`#94cce0`,W:`#ffffff`});break;case 26:t=P(`#e3c74f`,`#c7a832`,`#ad8f23`,e=>{e.fillStyle=`#b52b2b`,e.fillRect(2,7,12,1),e.fillRect(2,11,12,1)});break;case 27:t=P(`#5c391e`,`#754c2b`,`#634124`);break;case 28:case 205:t=M([`................`,`..........YY....`,`.........YYYY...`,`........YYYY....`,`.......YYYY.....`,`......YYYY......`,`.....YYYY.......`,`....YYYY........`,`...YYGG.........`,`..YYGG..........`,`..GGG...........`,`.GG.............`,`.G..............`,`................`,`................`,`................`],{".":null,Y:`#e8c948`,G:`#7da132`});break;case 29:t=P(`#858585`,`#787878`,`#636363`,e=>{e.fillStyle=`#f5d442`,e.fillRect(4,5,3,2),e.fillRect(9,8,3,2)});break;case 30:t=P(`#7a5634`,`#69482a`,`#593b21`);break;case 31:t=P(`#e0cfa0`,`#d1be8a`,`#bfa975`);break;case 32:t=P(`#c46c35`,`#ad5b28`,`#964c1f`);break;case 33:t=M([`................`,`.......YY.......`,`......OYYO......`,`.......OO.......`,`.......SS.......`,`.......SS.......`,`.......SS.......`,`.......SS.......`,`.......SS.......`,`.......SS.......`,`.......SS.......`,`.......SS.......`,`.......SS.......`,`.......SS.......`,`................`,`................`],{".":null,Y:`#ffff66`,O:`#ff8800`,S:`#754c24`});break;case 34:t=P(`#b89e5a`,`#754c2b`,`#634124`);break;case 35:t=P(`#d9731a`,`#e07a1f`,`#bd5e11`,e=>{e.fillStyle=`#4b6e26`,e.fillRect(7,3,2,2)});break;case 36:t=P(`#b37630`,`#9c6424`,`#80501b`,e=>{e.fillStyle=`#2b1a0b`,e.fillRect(2,7,12,1),e.fillStyle=`#d4d4d4`,e.fillRect(7,6,2,3)});break;case 41:case 42:case 43:case 44:t=M([`....DDDDDDDD....`,`....DWWWWWWd....`,`....DW..W..d....`,`...HDW..W..d....`,`....DWWWWWWd....`,`....DW..W..d....`,`....DW..W..d....`,`....DWWWWWWd....`,`...HDWWWWWId....`,`....DWWddWId....`,`....DWWddWWd....`,`....DWWWWWWd....`,`...HDWWddWWd....`,`....DWWddWWd....`,`....DWWWWWWd....`,`....DDDDDDDD....`],{".":null,D:`#6e4e27`,d:`#805b2e`,W:`#a87c45`,H:`#6e7378`,I:`#7d8288`});break;case 102:t=M([`................`,`................`,`...........l....`,`..........lS....`,`.........lS.....`,`........lS......`,`.......lS.......`,`......lS........`,`.....lS.........`,`....lS..........`,`...lS...........`,`..lS............`,`..S.............`,`................`,`................`,`................`],{".":null,S:`#6b4423`,l:`#9c6b36`});break;case 103:t=mo(`pickaxe`,`#b88246`,`#7d5426`,`#d6a163`);break;case 104:t=mo(`pickaxe`,`#8f8f8f`,`#5c5c5c`,`#bababa`);break;case 105:t=mo(`pickaxe`,`#dcdcdc`,`#9e9e9e`,`#ffffff`);break;case 106:t=mo(`axe`,`#b88246`,`#7d5426`,`#d6a163`);break;case 107:t=mo(`axe`,`#8f8f8f`,`#5c5c5c`,`#bababa`);break;case 108:t=mo(`shovel`,`#b88246`,`#7d5426`,`#d6a163`);break;case 109:t=mo(`shovel`,`#8f8f8f`,`#5c5c5c`,`#bababa`);break;case 113:t=mo(`pickaxe`,`#4ee2ec`,`#1e9aa6`,`#a3f7ff`);break;case 114:t=mo(`sword`,`#b88246`,`#7d5426`,`#d6a163`);break;case 115:t=mo(`sword`,`#8f8f8f`,`#5c5c5c`,`#bababa`);break;case 116:t=mo(`sword`,`#dcdcdc`,`#9e9e9e`,`#ffffff`);break;case 117:t=mo(`sword`,`#4ee2ec`,`#1e9aa6`,`#a3f7ff`);break;case 118:t=M([`................`,`................`,`................`,`......DDDDDD....`,`....DDLLLLLLD...`,`...DLLLLLLHHHD..`,`..DLHHHHHHHHHD..`,`..DHHHHHHHHDDD..`,`..DHHHHHDDD.....`,`..DDDDDD........`,`................`,`................`,`................`,`................`,`................`,`................`],{".":null,D:`#9c7811`,H:`#e8bc2c`,L:`#fff08a`});break;case 119:t=mo(`pickaxe`,`#f5d442`,`#b38d14`,`#fff59e`);break;case 120:t=mo(`sword`,`#f5d442`,`#b38d14`,`#fff59e`);break;case 121:t=mo(`axe`,`#dcdcdc`,`#9e9e9e`,`#ffffff`);break;case 122:t=mo(`axe`,`#4ee2ec`,`#1e9aa6`,`#a3f7ff`);break;case 123:t=mo(`shovel`,`#dcdcdc`,`#9e9e9e`,`#ffffff`);break;case 124:t=mo(`shovel`,`#4ee2ec`,`#1e9aa6`,`#a3f7ff`);break;case 125:case 129:t=M([`................`,`................`,`....DDDDDDDD....`,`...DLLLLLLLLD...`,`..DLHHHHHHHHHD..`,`..DHHHHHHHHHHD..`,`..DHHDDDDDDHHD..`,`..DHHD....DHHD..`,`..DHHD....DHHD..`,`..DDDD....DDDD..`,`................`,`................`,`................`,`................`,`................`,`................`],e===129?{".":null,D:`#1b6d75`,H:`#4ee2ec`,L:`#a3f7ff`}:{".":null,D:`#666`,H:`#ccc`,L:`#fff`});break;case 126:case 130:t=M([`................`,`..DDDD....DDDD..`,`.DLLLLD..DLLLLD.`,`.DHHHHDDDDHHHHD.`,`.DHHHHHHHHHHHHD.`,`.DHHHHHHHHHHHHD.`,`..DDDHHHHHHDDD..`,`....DHHHHHHD....`,`....DHHHHHHD....`,`....DHHHHHHD....`,`....DHHHHHHD....`,`....DHHHHHHD....`,`....DDDDDDDD....`,`................`,`................`,`................`],e===130?{".":null,D:`#1b6d75`,H:`#4ee2ec`,L:`#a3f7ff`}:{".":null,D:`#666`,H:`#ccc`,L:`#fff`});break;case 127:case 131:t=M([`................`,`...DDDDDDDDDD...`,`...DLLLLLLLLD...`,`...DHHHHHHHHHD..`,`...DHHHHHHHHHD..`,`...DHHHDDHHHHD..`,`...DHHHD.DHHHD..`,`...DHHHD.DHHHD..`,`...DHHHD.DHHHD..`,`...DHHHD.DHHHD..`,`...DHHHD.DHHHD..`,`...DHHHD.DHHHD..`,`...DDDDD.DDDDD..`,`................`,`................`,`................`],e===131?{".":null,D:`#1b6d75`,H:`#4ee2ec`,L:`#a3f7ff`}:{".":null,D:`#666`,H:`#ccc`,L:`#fff`});break;case 128:case 132:t=M([`................`,`................`,`................`,`................`,`...DDDD..DDDD...`,`...DHHD..DHHD...`,`...DHHD..DHHD...`,`...DHHD..DHHD...`,`..DLHHD..DHHLD..`,`..DHHHD..DHHHD..`,`..DDDDD..DDDDD..`,`................`,`................`,`................`,`................`,`................`],e===132?{".":null,D:`#1b6d75`,H:`#4ee2ec`,L:`#a3f7ff`}:{".":null,D:`#666`,H:`#ccc`,L:`#fff`});break;case 206:t=M([`................`,`................`,`................`,`.....OOOOOO.....`,`...OOLLLLLLOO...`,`..OLLBBBBBBLLO..`,`..OBBBBBBBBBBO..`,`..OBBDDDDDDBBO..`,`...OODDDDDDOO...`,`.....OOOOOO.....`,`................`,`................`,`................`,`................`,`................`,`................`],{".":null,O:`#593612`,D:`#8c5a23`,B:`#c48f45`,L:`#e6b86a`});break;case 207:t=M([`................`,`........SS......`,`.......SGG......`,`.....OORROO.....`,`....ORRRRRRO....`,`...ORHHRRRRRO...`,`...ORHHRRRRRO...`,`...ORRRRRRRRO...`,`...ORRRRRRRRO...`,`....ORRRRRRO....`,`.....ORRRRO.....`,`......OOOO......`,`................`,`................`,`................`,`................`],{".":null,O:`#6e0d0d`,R:`#d92626`,H:`#ff7878`,S:`#593612`,G:`#4da33b`});break;case 208:t=M([`................`,`................`,`.....OOOOOO.....`,`...OORRRRRROO...`,`..ORFFRRRRRRRO..`,`..ORFRRRRRFFRO..`,`..ORRRRRRRRFRO..`,`...OORRRRRROO...`,`.....OOOOOO.....`,`................`,`................`,`................`,`................`,`................`,`................`,`................`],{".":null,O:`#7a1919`,R:`#cc3333`,F:`#f5c6c6`});break;case 209:t=M([`................`,`................`,`.....OOOOOO.....`,`...OOBBBBBBOO...`,`..OBHHBBBBBBBO..`,`..OBHBBBBBHHBO..`,`..OBBBBBBBBHBO..`,`...OOBBBBBBOO...`,`.....OOOOOO.....`,`................`,`................`,`................`,`................`,`................`,`................`,`................`],{".":null,O:`#3d190b`,B:`#7d381e`,H:`#a85332`});break;case 110:t=M([`................`,`................`,`................`,`......DDDDDD....`,`....DDLLLLLLD...`,`...DLLLLLLHHHD..`,`..DLHHHHHHHHHD..`,`..DHHHHHHHHDDD..`,`..DHHHHHDDD.....`,`..DDDDDD........`,`................`,`................`,`................`,`................`,`................`,`................`],{".":null,D:`#6e6e6e`,H:`#c9c9c9`,L:`#f4f4f4`});break;case 111:t=M([`................`,`................`,`.....DDDDDD.....`,`....DLLLLLLD....`,`...DLLHHHHHHD...`,`..DLLHWWWWWHHD..`,`..DHHWWWWWWSHD..`,`..DHHWSSSSSSHD..`,`...DHHSSSSSHD...`,`....DHHSSSHD....`,`.....DHHHHD.....`,`......DHHDD.....`,`.......DD.......`,`................`,`................`,`................`],{".":null,D:`#1b6d75`,S:`#2cbcc9`,H:`#4ee2ec`,L:`#9ef7ff`,W:`#e8feff`});break;case 112:t=M([`................`,`................`,`.....BBBB.......`,`....BCCCCBB.....`,`...BCGGCCCCB....`,`..BCGGCCCCDCB...`,`..BCCCCCDDDDB...`,`..BCCCCDDDDDB...`,`...BDDDDDDDB....`,`....BDDDDDB.....`,`.....BBBBB......`,`................`,`................`,`................`,`................`,`................`],{".":null,B:`#0e0e0e`,D:`#1f1f1f`,C:`#333333`,G:`#4f4f4f`});break;case 201:t=M([`................`,`................`,`......OOOO......`,`....OOPPPPOO....`,`...OPPFPPPPPO...`,`..OPFFPPPPPPPO..`,`..OPPPPPFFPPPO..`,`..OPPPPFFPPPPO..`,`...OPPPPPPPPO...`,`....OOPPPPOO....`,`......OOOO......`,`................`,`................`,`................`,`................`,`................`],{".":null,O:`#a84e4e`,P:`#f08b8b`,F:`#ffd6d6`});break;case 202:t=M([`................`,`................`,`.....BBBB.......`,`...BBMMMMBB.....`,`..BMMFMMMMMB....`,`..BMFFMMMMMMB...`,`..BMMMMMMMBBB...`,`...BMMMMMBWWB...`,`....BBBBBWWB....`,`........BWWB....`,`.........BB.....`,`................`,`................`,`................`,`................`,`................`],{".":null,B:`#8c2d2d`,M:`#d95353`,F:`#f5baba`,W:`#f2eadf`});break;case 203:t=M([`................`,`................`,`......OOOO......`,`....OOBBBBOO....`,`...OBBHBBBBBO...`,`..OBHHBBBBBBBO..`,`..OBBBBBHHBBBO..`,`..OBBBBHHBBBBO..`,`...OBBBBBBBBO...`,`....OOBBBBOO....`,`......OOOO......`,`................`,`................`,`................`,`................`,`................`],{".":null,O:`#5e2e14`,B:`#b86538`,H:`#e0985e`});break;case 204:t=M([`................`,`................`,`.....OOOO.......`,`...OOBBBBOO.....`,`..OBBHBBBBBO....`,`..OBHHBBBBBBBO..`,`..OBBBBBBBBOO...`,`...OBBBBBOWWO...`,`....OOOOOWWO....`,`........OWWO....`,`.........OO.....`,`................`,`................`,`................`,`................`,`................`],{".":null,O:`#4a2010`,B:`#944321`,H:`#c9713c`,W:`#e8dfd1`});break;default:t=P(`#999`,`#777`,`#555`)}return x.set(e,t),t}var a={1:{id:1,name:`Grass Block`,color:`#5da130`,isBlock:!0,category:`blocks`},2:{id:2,name:`Dirt`,color:`#8b5a2b`,isBlock:!0,category:`blocks`},3:{id:3,name:`Stone`,color:`#7d7d7d`,isBlock:!0,category:`blocks`},4:{id:4,name:`Sand`,color:`#e2cf8b`,isBlock:!0,category:`blocks`},5:{id:5,name:`Oak Log`,color:`#6e4726`,isBlock:!0,category:`blocks`},6:{id:6,name:`Oak Leaves`,color:`#3b7a2a`,isBlock:!0,category:`blocks`},8:{id:8,name:`Bedrock`,color:`#333333`,isBlock:!0,category:`blocks`},9:{id:9,name:`Coal Ore`,color:`#595959`,isBlock:!0,category:`blocks`},10:{id:10,name:`Iron Ore`,color:`#9e8b7e`,isBlock:!0,category:`blocks`},11:{id:11,name:`Diamond Ore`,color:`#58b8c9`,isBlock:!0,category:`blocks`},12:{id:12,name:`Crafting Table`,color:`#b57b3c`,isBlock:!0,category:`blocks`},13:{id:13,name:`Furnace`,color:`#6b6b6b`,isBlock:!0,category:`blocks`},14:{id:14,name:`Cobblestone`,color:`#757575`,isBlock:!0,category:`blocks`},15:{id:15,name:`Oak Planks`,color:`#c48b4b`,isBlock:!0,category:`blocks`},16:{id:16,name:`Spruce Log`,color:`#3d2817`,isBlock:!0,category:`blocks`},17:{id:17,name:`Spruce Leaves`,color:`#264d33`,isBlock:!0,category:`blocks`},18:{id:18,name:`Birch Log`,color:`#e6e2d8`,isBlock:!0,category:`blocks`},19:{id:19,name:`Birch Leaves`,color:`#5ea83c`,isBlock:!0,category:`blocks`},20:{id:20,name:`Acacia Log`,color:`#6e6960`,isBlock:!0,category:`blocks`},21:{id:21,name:`Acacia Leaves`,color:`#708c2b`,isBlock:!0,category:`blocks`},22:{id:22,name:`Snowy Grass`,color:`#edf5f7`,isBlock:!0,category:`blocks`},23:{id:23,name:`Sandstone`,color:`#dec987`,isBlock:!0,category:`blocks`},24:{id:24,name:`Gravel`,color:`#85817d`,isBlock:!0,category:`blocks`},25:{id:25,name:`Glass`,color:`#b8e2f0`,isBlock:!0,category:`blocks`},26:{id:26,name:`Hay Bale`,color:`#d4b53b`,isBlock:!0,category:`blocks`},27:{id:27,name:`Farmland`,color:`#54351b`,isBlock:!0,category:`blocks`},28:{id:28,name:`Wheat Crops`,color:`#d9b93b`,isBlock:!0,category:`blocks`},29:{id:29,name:`Gold Ore`,color:`#d9c24e`,isBlock:!0,category:`blocks`},30:{id:30,name:`Spruce Planks`,color:`#6b4a2b`,isBlock:!0,category:`blocks`},31:{id:31,name:`Birch Planks`,color:`#d6c38f`,isBlock:!0,category:`blocks`},32:{id:32,name:`Acacia Planks`,color:`#b8622c`,isBlock:!0,category:`blocks`},33:{id:33,name:`Torch`,color:`#ffbb33`,isBlock:!0,category:`blocks`},34:{id:34,name:`Grass Path`,color:`#a88f4c`,isBlock:!0,category:`blocks`},35:{id:35,name:`Pumpkin`,color:`#d67018`,isBlock:!0,category:`blocks`},36:{id:36,name:`Chest`,color:`#a66b29`,isBlock:!0,category:`blocks`},41:{id:41,name:`Oak Door`,color:`#a87c45`,isBlock:!0,category:`blocks`},101:{id:101,name:`Oak Planks`,color:`#c48b4b`,isBlock:!0,category:`blocks`},102:{id:102,name:`Stick`,color:`#9c6b36`,isBlock:!1,category:`materials`},103:{id:103,name:`Wooden Pickaxe`,color:`#b88246`,isBlock:!1,category:`tools`,toolType:`pickaxe`,tier:1,speed:2.2},104:{id:104,name:`Stone Pickaxe`,color:`#8f8f8f`,isBlock:!1,category:`tools`,toolType:`pickaxe`,tier:2,speed:3.6},105:{id:105,name:`Iron Pickaxe`,color:`#d8d8d8`,isBlock:!1,category:`tools`,toolType:`pickaxe`,tier:3,speed:5},106:{id:106,name:`Wooden Axe`,color:`#b88246`,isBlock:!1,category:`tools`,toolType:`axe`,tier:1,speed:2.2},107:{id:107,name:`Stone Axe`,color:`#8f8f8f`,isBlock:!1,category:`tools`,toolType:`axe`,tier:2,speed:3.6},108:{id:108,name:`Wooden Shovel`,color:`#b88246`,isBlock:!1,category:`tools`,toolType:`shovel`,tier:1,speed:2.2},109:{id:109,name:`Stone Shovel`,color:`#8f8f8f`,isBlock:!1,category:`tools`,toolType:`shovel`,tier:2,speed:3.6},110:{id:110,name:`Iron Ingot`,color:`#e2e2e2`,isBlock:!1,category:`materials`},111:{id:111,name:`Diamond`,color:`#4ee2ec`,isBlock:!1,category:`materials`},112:{id:112,name:`Coal`,color:`#262626`,isBlock:!1,category:`materials`},113:{id:113,name:`Diamond Pickaxe`,color:`#4ee2ec`,isBlock:!1,category:`tools`,toolType:`pickaxe`,tier:4,speed:6.5},114:{id:114,name:`Wooden Sword`,color:`#b88246`,isBlock:!1,category:`tools`,toolType:`sword`,tier:1,damage:5},115:{id:115,name:`Stone Sword`,color:`#8f8f8f`,isBlock:!1,category:`tools`,toolType:`sword`,tier:2,damage:6},116:{id:116,name:`Iron Sword`,color:`#d8d8d8`,isBlock:!1,category:`tools`,toolType:`sword`,tier:3,damage:7},117:{id:117,name:`Diamond Sword`,color:`#4ee2ec`,isBlock:!1,category:`tools`,toolType:`sword`,tier:4,damage:8},118:{id:118,name:`Gold Ingot`,color:`#f5d442`,isBlock:!1,category:`materials`},119:{id:119,name:`Golden Pickaxe`,color:`#f5d442`,isBlock:!1,category:`tools`,toolType:`pickaxe`,tier:3,speed:7.5},120:{id:120,name:`Golden Sword`,color:`#f5d442`,isBlock:!1,category:`tools`,toolType:`sword`,tier:2,damage:5},121:{id:121,name:`Iron Axe`,color:`#d8d8d8`,isBlock:!1,category:`tools`,toolType:`axe`,tier:3,speed:5},122:{id:122,name:`Diamond Axe`,color:`#4ee2ec`,isBlock:!1,category:`tools`,toolType:`axe`,tier:4,speed:6.5},123:{id:123,name:`Iron Shovel`,color:`#d8d8d8`,isBlock:!1,category:`tools`,toolType:`shovel`,tier:3,speed:5},124:{id:124,name:`Diamond Shovel`,color:`#4ee2ec`,isBlock:!1,category:`tools`,toolType:`shovel`,tier:4,speed:6.5},125:{id:125,name:`Iron Helmet`,color:`#dcdcdc`,isBlock:!1,category:`armor`,armorSlot:0,defense:2},126:{id:126,name:`Iron Chestplate`,color:`#dcdcdc`,isBlock:!1,category:`armor`,armorSlot:1,defense:6},127:{id:127,name:`Iron Leggings`,color:`#dcdcdc`,isBlock:!1,category:`armor`,armorSlot:2,defense:5},128:{id:128,name:`Iron Boots`,color:`#dcdcdc`,isBlock:!1,category:`armor`,armorSlot:3,defense:2},129:{id:129,name:`Diamond Helmet`,color:`#4ee2ec`,isBlock:!1,category:`armor`,armorSlot:0,defense:3},130:{id:130,name:`Diamond Chestplate`,color:`#4ee2ec`,isBlock:!1,category:`armor`,armorSlot:1,defense:8},131:{id:131,name:`Diamond Leggings`,color:`#4ee2ec`,isBlock:!1,category:`armor`,armorSlot:2,defense:6},132:{id:132,name:`Diamond Boots`,color:`#4ee2ec`,isBlock:!1,category:`armor`,armorSlot:3,defense:3},201:{id:201,name:`Raw Porkchop`,color:`#e88b8b`,isBlock:!1,category:`food`,edible:!0,hunger:3,saturation:1.8},202:{id:202,name:`Raw Mutton`,color:`#d96464`,isBlock:!1,category:`food`,edible:!0,hunger:2,saturation:1.2},203:{id:203,name:`Cooked Porkchop`,color:`#b86538`,isBlock:!1,category:`food`,edible:!0,hunger:8,saturation:12.8},204:{id:204,name:`Cooked Mutton`,color:`#9e4c2a`,isBlock:!1,category:`food`,edible:!0,hunger:6,saturation:9.6},205:{id:205,name:`Wheat`,color:`#deb841`,isBlock:!1,category:`materials`},206:{id:206,name:`Bread`,color:`#c48f45`,isBlock:!1,category:`food`,edible:!0,hunger:5,saturation:6},207:{id:207,name:`Apple`,color:`#d92626`,isBlock:!1,category:`food`,edible:!0,hunger:4,saturation:2.4},208:{id:208,name:`Raw Beef`,color:`#cc4444`,isBlock:!1,category:`food`,edible:!0,hunger:3,saturation:1.8},209:{id:209,name:`Steak`,color:`#823b20`,isBlock:!1,category:`food`,edible:!0,hunger:8,saturation:12.8}};function o(e,t){return t===0?e===0:t===`PLANK`?e===15||e===101||e===30||e===31||e===32:t===`COBBLE`?e===14||e===3:t===`COAL`?e===112||e===9:e===t}var s=[{shapeless:!0,ingredients:[5],outputId:15,outputCount:4},{shapeless:!0,ingredients:[16],outputId:30,outputCount:4},{shapeless:!0,ingredients:[18],outputId:31,outputCount:4},{shapeless:!0,ingredients:[20],outputId:32,outputCount:4},{shapeless:!0,ingredients:[26],outputId:205,outputCount:9},{pattern:[[`PLANK`],[`PLANK`]],outputId:102,outputCount:4},{pattern:[[`PLANK`,`PLANK`],[`PLANK`,`PLANK`]],outputId:12,outputCount:1},{pattern:[[`COBBLE`,`COBBLE`,`COBBLE`],[`COBBLE`,0,`COBBLE`],[`COBBLE`,`COBBLE`,`COBBLE`]],outputId:13,outputCount:1},{pattern:[[`PLANK`,`PLANK`,`PLANK`],[`PLANK`,0,`PLANK`],[`PLANK`,`PLANK`,`PLANK`]],outputId:36,outputCount:1},{pattern:[[`PLANK`,`PLANK`],[`PLANK`,`PLANK`],[`PLANK`,`PLANK`]],outputId:41,outputCount:3},{pattern:[[`COAL`],[102]],outputId:33,outputCount:4},{pattern:[[4,4],[4,4]],outputId:23,outputCount:1},{pattern:[[205,205,205]],outputId:206,outputCount:1},{pattern:[[205,205,205],[205,205,205],[205,205,205]],outputId:26,outputCount:1},{pattern:[[`PLANK`,`PLANK`,`PLANK`],[0,102,0],[0,102,0]],outputId:103,outputCount:1},{pattern:[[`COBBLE`,`COBBLE`,`COBBLE`],[0,102,0],[0,102,0]],outputId:104,outputCount:1},{pattern:[[110,110,110],[0,102,0],[0,102,0]],outputId:105,outputCount:1},{pattern:[[118,118,118],[0,102,0],[0,102,0]],outputId:119,outputCount:1},{pattern:[[111,111,111],[0,102,0],[0,102,0]],outputId:113,outputCount:1},{pattern:[[`PLANK`,`PLANK`],[`PLANK`,102],[0,102]],outputId:106,outputCount:1},{pattern:[[`PLANK`,`PLANK`],[102,`PLANK`],[102,0]],outputId:106,outputCount:1},{pattern:[[`COBBLE`,`COBBLE`],[`COBBLE`,102],[0,102]],outputId:107,outputCount:1},{pattern:[[`COBBLE`,`COBBLE`],[102,`COBBLE`],[102,0]],outputId:107,outputCount:1},{pattern:[[110,110],[110,102],[0,102]],outputId:121,outputCount:1},{pattern:[[110,110],[102,110],[102,0]],outputId:121,outputCount:1},{pattern:[[111,111],[111,102],[0,102]],outputId:122,outputCount:1},{pattern:[[111,111],[102,111],[102,0]],outputId:122,outputCount:1},{pattern:[[`PLANK`],[102],[102]],outputId:108,outputCount:1},{pattern:[[`COBBLE`],[102],[102]],outputId:109,outputCount:1},{pattern:[[110],[102],[102]],outputId:123,outputCount:1},{pattern:[[111],[102],[102]],outputId:124,outputCount:1},{pattern:[[`PLANK`],[`PLANK`],[102]],outputId:114,outputCount:1},{pattern:[[`COBBLE`],[`COBBLE`],[102]],outputId:115,outputCount:1},{pattern:[[110],[110],[102]],outputId:116,outputCount:1},{pattern:[[118],[118],[102]],outputId:120,outputCount:1},{pattern:[[111],[111],[102]],outputId:117,outputCount:1},{pattern:[[110,110,110],[110,0,110]],outputId:125,outputCount:1},{pattern:[[110,0,110],[110,110,110],[110,110,110]],outputId:126,outputCount:1},{pattern:[[110,110,110],[110,0,110],[110,0,110]],outputId:127,outputCount:1},{pattern:[[110,0,110],[110,0,110]],outputId:128,outputCount:1},{pattern:[[111,111,111],[111,0,111]],outputId:129,outputCount:1},{pattern:[[111,0,111],[111,111,111],[111,111,111]],outputId:130,outputCount:1},{pattern:[[111,111,111],[111,0,111],[111,0,111]],outputId:131,outputCount:1},{pattern:[[111,0,111],[111,0,111]],outputId:132,outputCount:1}];function c(){return{id:0,name:`Empty`,color:`transparent`,count:0}}function l(e,t,n){if(!t||n<=0)e.id=0,e.name=`Empty`,e.color=`transparent`,e.count=0;else{let r=a[t]||{name:`Item #${t}`,color:`#888`};e.id=t,e.name=r.name,e.color=r.color,e.count=n}}var u=!1;function d(){if(u)return;u=!0;let e=document.createElement(`style`);e.textContent=`
    .mc-gui-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.58);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 1800;
      font-family: monospace;
      user-select: none;
    }
    .mc-gui-backdrop.open { display: flex; }

    .mc-gui-window {
      background: #c6c6c6;
      border: 2px solid #000000;
      border-radius: 3px;
      box-shadow:
        inset 3px 3px 0 #ffffff,
        inset -3px -3px 0 #555555,
        0 10px 30px rgba(0, 0, 0, 0.75);
      padding: 14px 16px 14px 16px;
      color: #404040;
      display: flex;
      flex-direction: column;
      gap: 10px;
      image-rendering: pixelated;
    }

    .mc-gui-label {
      font-size: 14px;
      font-weight: bold;
      color: #404040;
      margin: 0;
      letter-spacing: 0.3px;
    }

    .mc-gui-slot {
      position: relative;
      width: 36px;
      height: 36px;
      background: #8b8b8b;
      border-top: 2px solid #373737;
      border-left: 2px solid #373737;
      border-right: 2px solid #ffffff;
      border-bottom: 2px solid #ffffff;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .mc-gui-slot:hover {
      background: #a6a6a6;
    }
    .mc-gui-slot.output-big {
      width: 44px;
      height: 44px;
    }
    .mc-gui-slot img {
      width: 30px;
      height: 30px;
      image-rendering: pixelated;
      pointer-events: none;
    }
    .mc-gui-slot-count {
      position: absolute;
      bottom: 1px;
      right: 2px;
      font-size: 12px;
      font-weight: bold;
      color: #ffffff;
      text-shadow: 2px 2px 0 #3f3f3f;
      pointer-events: none;
      line-height: 1;
    }
    .mc-gui-slot-placeholder {
      width: 22px;
      height: 22px;
      opacity: 0.42;
      pointer-events: none;
    }

    .mc-gui-grid-9 {
      display: grid;
      grid-template-columns: repeat(9, 36px);
      gap: 0px;
    }
    .mc-gui-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, 36px);
      gap: 0px;
    }
    .mc-gui-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 36px);
      gap: 0px;
    }

    .mc-inv-top {
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }
    .mc-inv-armor {
      display: flex;
      flex-direction: column;
      gap: 0px;
    }
    .mc-inv-player-box {
      width: 96px;
      height: 144px;
      background: #000000;
      border-top: 2px solid #373737;
      border-left: 2px solid #373737;
      border-right: 2px solid #ffffff;
      border-bottom: 2px solid #ffffff;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .mc-inv-right {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 144px;
      flex: 1;
      padding-left: 4px;
    }
    .mc-inv-craft-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 4px;
    }
    .mc-table-top {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 4px 0 6px;
    }
    .mc-table-craft-row {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .mc-inv-section {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .mc-hotbar-gap {
      height: 6px;
    }

    .mc-gui-footer-hint {
      font-size: 11px;
      color: #555555;
      text-align: center;
      margin-top: -2px;
    }

    .mc-cursor-stack {
      position: fixed;
      pointer-events: none;
      z-index: 2500;
      display: none;
      width: 34px;
      height: 34px;
      transform: translate(-50%, -50%);
    }
    .mc-cursor-stack img {
      width: 32px;
      height: 32px;
      image-rendering: pixelated;
    }
    .mc-cursor-stack .mc-gui-slot-count {
      bottom: 0px;
      right: 1px;
    }

    .mc-gui-tooltip {
      position: fixed;
      pointer-events: none;
      z-index: 2600;
      display: none;
      background: rgba(16, 0, 16, 0.94);
      border: 2px solid #28007f;
      box-shadow: 0 0 0 2px #100010;
      color: #ffffff;
      font-family: monospace;
      font-size: 13px;
      padding: 3px 7px;
      white-space: nowrap;
    }
  `,document.head.appendChild(e)}var f=null,p=null;function m(){return f||(f=document.createElement(`div`),f.className=`mc-cursor-stack`,document.body.appendChild(f),p=document.createElement(`div`),p.className=`mc-gui-tooltip`,document.body.appendChild(p),window.addEventListener(`mousemove`,e=>{f.style.left=`${e.clientX}px`,f.style.top=`${e.clientY}px`,p.style.left=`${e.clientX+14}px`,p.style.top=`${e.clientY-26}px`})),{cursorEl:f,tooltipEl:p}}function h(e,t,n=``){if(e.innerHTML=``,t&&t.id>0&&t.count>0){let n=document.createElement(`img`);if(n.src=i(t.id),n.alt=t.name||``,n.draggable=!1,e.appendChild(n),t.count>1){let n=document.createElement(`span`);n.className=`mc-gui-slot-count`,n.textContent=t.count,e.appendChild(n)}}else n&&(e.innerHTML=n)}function g(e,t){if(t&&t.id>0&&t.count>0){e.style.display=`block`,e.innerHTML=``;let n=document.createElement(`img`);if(n.src=i(t.id),n.draggable=!1,e.appendChild(n),t.count>1){let n=document.createElement(`span`);n.className=`mc-gui-slot-count`,n.textContent=t.count,e.appendChild(n)}}else e.style.display=`none`}function _(e,t,n){if(!n){if(t.id===0||t.count===0)e.id>0&&e.count>0&&(l(t,e.id,e.count),l(e,0,0));else if(e.id===0||e.count===0)l(e,t.id,t.count),l(t,0,0);else if(e.id===t.id&&e.count<64){let n=Math.min(64-e.count,t.count);e.count+=n,t.count-=n,t.count<=0&&l(t,0,0)}else{let n=e.id,r=e.count;l(e,t.id,t.count),l(t,n,r)}}else if(t.id===0||t.count===0){if(e.id>0&&e.count>0){let n=Math.ceil(e.count/2);l(t,e.id,n),e.count-=n,e.count<=0&&l(e,0,0)}}else e.id===0||e.count===0?(l(e,t.id,1),--t.count,t.count<=0&&l(t,0,0)):e.id===t.id&&e.count<64&&(e.count+=1,--t.count,t.count<=0&&l(t,0,0))}function v(e,t){if(!(!e||e.id<=0||e.count<=0)){for(let n of t)for(let t of n){if(e.count<=0)break;if(t.id===e.id&&t.count<64){let n=Math.min(64-t.count,e.count);t.count+=n,e.count-=n}}for(let n of t)for(let t of n){if(e.count<=0)break;(t.id===0||t.count===0)&&(l(t,e.id,e.count),e.count=0)}e.count<=0&&l(e,0,0)}}var y=[`<svg class="mc-gui-slot-placeholder" viewBox="0 0 16 16"><path d="M4 3h8v2h1v6h-2V7H5v4H3V5h1V3z" fill="#444"/></svg>`,`<svg class="mc-gui-slot-placeholder" viewBox="0 0 16 16"><path d="M2 3h4v2h4V3h4v5h-2v6H4V8H2V3z" fill="#444"/></svg>`,`<svg class="mc-gui-slot-placeholder" viewBox="0 0 16 16"><path d="M3 2h10v5h-1v7H9V8H7v6H4V7H3V2z" fill="#444"/></svg>`,`<svg class="mc-gui-slot-placeholder" viewBox="0 0 16 16"><path d="M3 4h3v6h1v3H2v-3h1V4zm7 0h3v6h1v3H9v-3h1V4z" fill="#444"/></svg>`],b=`<svg width="26" height="20" viewBox="0 0 26 20"><path d="M0 7h15V2l11 8-11 8v-5H0V7z" fill="#8b8b8b"/></svg>`,e=class{constructor(e,t={}){this.ui=e,this.callbacks=t,this.isOpen=!1,this.tableMode=!1,this.grid=Array.from({length:9},()=>c()),this.cursor=c(),this.hoveredSlotAction=null,d();let{cursorEl:n,tooltipEl:r}=m();this.cursorEl=n,this.tooltipEl=r,this.injectUI(),this.setupListeners()}injectUI(){this.backdrop=document.createElement(`div`),this.backdrop.className=`mc-gui-backdrop`,this.backdrop.innerHTML=`<div class="mc-gui-window" id="mcCraftWindow"></div>`,document.body.appendChild(this.backdrop),this.windowEl=this.backdrop.querySelector(`#mcCraftWindow`),this.backdrop.addEventListener(`contextmenu`,e=>e.preventDefault()),this.backdrop.addEventListener(`mousedown`,e=>{e.target===this.backdrop&&this.close()})}getGridSize(){return this.tableMode?3:2}getActiveGridSlots(){let e=this.getGridSize();return this.grid.slice(0,e*e)}getMatchedRecipe(){return function(e,t){let n=[],r=t,i=-1,a=t,c=-1;for(let o=0;o<t;o++)for(let s=0;s<t;s++){let l=e[o*t+s];l&&l.id>0&&l.count>0&&(n.push(l.id),o<r&&(r=o),o>i&&(i=o),s<a&&(a=s),s>c&&(c=s))}if(n.length===0)return null;let l=i-r+1,u=c-a+1;for(let i of s)if(i.shapeless){if(n.length!==i.ingredients.length)continue;let e=[...n].sort((e,t)=>e-t),t=[...i.ingredients].sort((e,t)=>e-t);if(e.every((e,n)=>e===t[n]))return{outputId:i.outputId,outputCount:i.outputCount}}else{let n=i.pattern;if(n.length!==l||n[0].length!==u)continue;let s=!0;for(let i=0;i<l&&s;i++)for(let c=0;c<u;c++){let l=e[(r+i)*t+(a+c)];if(!o(l&&l.count>0?l.id:0,n[i][c])){s=!1;break}}if(s)return{outputId:i.outputId,outputCount:i.outputCount}}return null}(this.getActiveGridSlots(),this.getGridSize())}consumeOneCraft(){let e=this.getGridSize();for(let t=0;t<e*e;t++){let e=this.grid[t];e.id>0&&e.count>0&&(e.count--,e.count<=0&&l(e,0,0))}}handleOutputClick(e){let t=this.getMatchedRecipe();if(t){if(e){let e=!1;for(let n=0;n<64;n++){let n=this.getMatchedRecipe();if(!n||n.outputId!==t.outputId||this.ui.addBlockToInventory(n.outputId,n.outputCount)<n.outputCount)break;this.consumeOneCraft(),e=!0}e&&this.callbacks.onCraftSuccess?.()}else this.cursor.id===0||this.cursor.count===0?(l(this.cursor,t.outputId,t.outputCount),this.consumeOneCraft(),this.callbacks.onCraftSuccess?.()):this.cursor.id===t.outputId&&this.cursor.count+t.outputCount<=64&&(this.cursor.count+=t.outputCount,this.consumeOneCraft(),this.callbacks.onCraftSuccess?.());this.ui.renderHotbar(),this.render()}}bindSlotEvents(e,t,n,r){e.addEventListener(`mousedown`,e=>{e.preventDefault(),e.stopPropagation(),n(e.button===2,e.shiftKey),this.ui.renderHotbar(),this.render()}),e.addEventListener(`mouseenter`,()=>{this.hoveredSlotAction=()=>{n(!0,!1),this.ui.renderHotbar(),this.render()};let e=r?r():t&&t.id>0&&t.count>0?t.name:``;e?(this.tooltipEl.textContent=e,this.tooltipEl.style.display=`block`):this.tooltipEl.style.display=`none`}),e.addEventListener(`mouseleave`,()=>{this.hoveredSlotAction=null,this.tooltipEl.style.display=`none`})}buildInventoryRows(){let e=document.createElement(`div`);if(e.className=`mc-inv-section`,this.tableMode){let t=document.createElement(`div`);t.className=`mc-gui-label`,t.textContent=`Inventory`,e.appendChild(t)}let t=document.createElement(`div`);t.className=`mc-gui-grid-9`;for(let e=0;e<27;e++){let n=this.ui.inventory[e],r=document.createElement(`div`);r.className=`mc-gui-slot`,h(r,n),this.bindSlotEvents(r,n,(e,t)=>{t&&!e?v(n,[this.ui.hotbar]):_(n,this.cursor,e)}),t.appendChild(r)}e.appendChild(t);let n=document.createElement(`div`);n.className=`mc-hotbar-gap`,e.appendChild(n);let r=document.createElement(`div`);r.className=`mc-gui-grid-9`;for(let e=0;e<9;e++){let t=this.ui.hotbar[e],n=document.createElement(`div`);n.className=`mc-gui-slot`,h(n,t),this.bindSlotEvents(n,t,(e,n)=>{n&&!e?v(t,[this.ui.inventory]):_(t,this.cursor,e)}),r.appendChild(n)}return e.appendChild(r),e}render(){this.windowEl.innerHTML=``,this.hoveredSlotAction=null,this.tooltipEl.style.display=`none`;let e=this.getMatchedRecipe(),t=e?{id:e.outputId,name:a[e.outputId]?.name||``,count:e.outputCount}:c();if(this.tableMode){let e=document.createElement(`div`);e.className=`mc-table-top`;let n=document.createElement(`div`);n.className=`mc-gui-label`,n.style.alignSelf=`flex-start`,n.textContent=`Crafting`,e.appendChild(n);let r=document.createElement(`div`);r.className=`mc-table-craft-row`;let i=document.createElement(`div`);i.className=`mc-gui-grid-3`;for(let e=0;e<9;e++){let t=this.grid[e],n=document.createElement(`div`);n.className=`mc-gui-slot`,h(n,t),this.bindSlotEvents(n,t,(e,n)=>{n&&!e?v(t,[this.ui.hotbar,this.ui.inventory]):_(t,this.cursor,e)}),i.appendChild(n)}r.appendChild(i);let a=document.createElement(`div`);a.innerHTML=b,r.appendChild(a);let o=document.createElement(`div`);o.className=`mc-gui-slot output-big`,h(o,t),this.bindSlotEvents(o,t,(e,t)=>this.handleOutputClick(t),()=>t.id?t.name:``),r.appendChild(o),e.appendChild(r),this.windowEl.appendChild(e)}else{let e=document.createElement(`div`);e.className=`mc-inv-top`;let n=document.createElement(`div`);n.className=`mc-inv-armor`;for(let e=0;e<4;e++){let t=this.ui.armor[e],r=document.createElement(`div`);r.className=`mc-gui-slot`,h(r,t,y[e]),this.bindSlotEvents(r,t,e=>_(t,this.cursor,e)),n.appendChild(r)}e.appendChild(n);let r=document.createElement(`div`);r.className=`mc-inv-player-box`,r.innerHTML=`
    <svg width="64" height="112" viewBox="0 0 16 28" shape-rendering="crispEdges">
      <!-- Head -->
      <rect x="4" y="1" width="8" height="8" fill="#c6865c"/>
      <rect x="4" y="1" width="8" height="2" fill="#4a2e19"/>
      <rect x="4" y="3" width="1" height="1" fill="#4a2e19"/>
      <rect x="11" y="3" width="1" height="1" fill="#4a2e19"/>
      <!-- Eyes -->
      <rect x="5" y="5" width="1" height="1" fill="#ffffff"/>
      <rect x="6" y="5" width="1" height="1" fill="#3b2f8f"/>
      <rect x="9" y="5" width="1" height="1" fill="#3b2f8f"/>
      <rect x="10" y="5" width="1" height="1" fill="#ffffff"/>
      <!-- Nose & Beard -->
      <rect x="7" y="6" width="2" height="1" fill="#9c623e"/>
      <rect x="6" y="7" width="4" height="2" fill="#6b3e26"/>
      <rect x="7" y="7" width="2" height="1" fill="#b87650"/>
      <!-- Torso (Cyan Shirt) -->
      <rect x="4" y="9" width="8" height="9" fill="#00a8a8"/>
      <rect x="5" y="10" width="6" height="7" fill="#009292"/>
      <!-- Arms -->
      <rect x="1" y="9" width="3" height="3" fill="#00a8a8"/>
      <rect x="12" y="9" width="3" height="3" fill="#00a8a8"/>
      <rect x="1" y="12" width="3" height="6" fill="#c6865c"/>
      <rect x="12" y="12" width="3" height="6" fill="#c6865c"/>
      <!-- Legs (Blue Pants) -->
      <rect x="4" y="18" width="4" height="8" fill="#3b369c"/>
      <rect x="8" y="18" width="4" height="8" fill="#2e2a7d"/>
      <!-- Shoes -->
      <rect x="4" y="26" width="4" height="2" fill="#555555"/>
      <rect x="8" y="26" width="4" height="2" fill="#444444"/>
    </svg>
  `,e.appendChild(r);let i=document.createElement(`div`);i.className=`mc-inv-right`;let a=document.createElement(`div`),o=document.createElement(`div`);o.className=`mc-gui-label`,o.textContent=`Crafting`,a.appendChild(o);let s=document.createElement(`div`);s.className=`mc-inv-craft-row`;let c=document.createElement(`div`);c.className=`mc-gui-grid-2`;for(let e=0;e<4;e++){let t=this.grid[e],n=document.createElement(`div`);n.className=`mc-gui-slot`,h(n,t),this.bindSlotEvents(n,t,(e,n)=>{n&&!e?v(t,[this.ui.hotbar,this.ui.inventory]):_(t,this.cursor,e)}),c.appendChild(n)}s.appendChild(c);let l=document.createElement(`div`);l.innerHTML=b,s.appendChild(l);let u=document.createElement(`div`);u.className=`mc-gui-slot`,h(u,t),this.bindSlotEvents(u,t,(e,t)=>this.handleOutputClick(t),()=>t.id?t.name:``),s.appendChild(u),a.appendChild(s),i.appendChild(a),e.appendChild(i),this.windowEl.appendChild(e)}this.windowEl.appendChild(this.buildInventoryRows());let n=document.createElement(`div`);n.className=`mc-gui-footer-hint`,n.textContent=`Click: Pick/Place | [F] or Right-Click on slot: Split / Place 1 | Shift+Click: Quick Move | [E]: Close`,this.windowEl.appendChild(n),g(this.cursorEl,this.cursor)}returnGridAndCursorToInventory(){this.cursor.id>0&&this.cursor.count>0&&(this.ui.addBlockToInventory(this.cursor.id,this.cursor.count),l(this.cursor,0,0));for(let e of this.grid)e.id>0&&e.count>0&&(this.ui.addBlockToInventory(e.id,e.count),l(e,0,0));this.ui.renderHotbar()}open(e=!1){this.callbacks.isBlocked?.()||(this.tableMode=!!e,this.isOpen=!0,this.backdrop.classList.add(`open`),this.render(),document.pointerLockElement&&document.exitPointerLock(),this.callbacks.onStateChange?.(!0))}close(){this.isOpen&&(this.returnGridAndCursorToInventory(),this.isOpen=!1,this.tableMode=!1,this.backdrop.classList.remove(`open`),this.cursorEl.style.display=`none`,this.tooltipEl.style.display=`none`,this.hoveredSlotAction=null,this.callbacks.onStateChange?.(!1))}setupListeners(){window.addEventListener(`keydown`,e=>{this.isOpen?e.key===`Escape`||e.code===`KeyE`?(e.preventDefault(),e.stopImmediatePropagation(),this.close()):e.code===`KeyF`&&!e.repeat&&this.hoveredSlotAction&&(e.preventDefault(),e.stopImmediatePropagation(),this.hoveredSlotAction()):!this.callbacks.isBlocked?.()&&e.code===`KeyE`&&(e.preventDefault(),e.stopImmediatePropagation(),this.open(!1))},!0)}},S={201:{outputId:203,cookTime:4},202:{outputId:204,cookTime:4},208:{outputId:209,cookTime:4},10:{outputId:110,cookTime:4},29:{outputId:118,cookTime:4},11:{outputId:111,cookTime:4},9:{outputId:112,cookTime:4},14:{outputId:3,cookTime:4},4:{outputId:25,cookTime:4}},C={112:32,9:24,5:12,16:12,18:12,20:12,15:8,101:8,30:8,31:8,32:8,102:4};function w(){return{id:0,name:`Empty`,color:`transparent`,count:0}}function T(e,t,n){if(!t||n<=0)e.id=0,e.name=`Empty`,e.color=`transparent`,e.count=0;else{let r=a[t]||{name:`Item #${t}`,color:`#888`};e.id=t,e.name=r.name,e.color=r.color,e.count=n}}function E(){return{input:w(),fuel:w(),output:w(),burnTime:0,maxBurnTime:0,cookProgress:0,cookTime:4}}var D=!1,O=`<svg width="22" height="22" viewBox="0 0 14 14" shape-rendering="crispEdges"><path d="M6 1h2v2h1v2h2v2h1v4h-1v1H9v1H5v-1H3v-1H2V7h1V5h2V3h1V1z" fill="#8b8b8b"/></svg>`,k=`<svg width="22" height="22" viewBox="0 0 14 14" shape-rendering="crispEdges"><path d="M6 1h2v2h1v2h2v2h1v4h-1v1H9v1H5v-1H3v-1H2V7h1V5h2V3h1V1z" fill="#ff5500"/><path d="M6 4h2v2h1v2h1v3H9v1H5v-1H4V8h1V6h1V4z" fill="#ffaa00"/><path d="M6 8h2v3H6V8z" fill="#ffff55"/></svg>`,A=`<svg width="34" height="24" viewBox="0 0 26 20"><path d="M0 7h15V2l11 8-11 8v-5H0V7z" fill="#8b8b8b"/></svg>`,j=`<svg width="34" height="24" viewBox="0 0 26 20"><path d="M0 7h15V2l11 8-11 8v-5H0V7z" fill="#ffffff"/></svg>`,t=class{constructor(e,t={}){this.ui=e,this.callbacks=t,this.isOpen=!1,this.activeKey=null,this.furnaces=new Map,this.cursor=w(),this.hoveredSlotAction=null,d(),function(){if(D)return;D=!0;let e=document.createElement(`style`);e.textContent=`
    .mc-furnace-top {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 2px 0 6px;
    }
    .mc-furnace-grid {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
    }
    .mc-furnace-left {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }
    .mc-flame-box {
      position: relative;
      width: 22px;
      height: 22px;
    }
    .mc-flame-bg, .mc-flame-lit {
      position: absolute;
      inset: 0;
    }
    .mc-flame-lit {
      overflow: hidden;
      clip-path: inset(100% 0 0 0);
    }
    .mc-arrow-box {
      position: relative;
      width: 34px;
      height: 24px;
    }
    .mc-arrow-bg, .mc-arrow-lit {
      position: absolute;
      inset: 0;
    }
    .mc-arrow-lit {
      overflow: hidden;
      clip-path: inset(0 100% 0 0);
    }
  `,document.head.appendChild(e)}();let{cursorEl:n,tooltipEl:r}=m();this.cursorEl=n,this.tooltipEl=r,this.injectUI(),this.setupListeners()}getFurnace(e){return this.furnaces.has(e)||this.furnaces.set(e,E()),this.furnaces.get(e)}clear(){this.close(),this.furnaces.clear()}serialize(){let e={};for(let[t,n]of this.furnaces.entries())(n.input.count>0||n.fuel.count>0||n.output.count>0||n.burnTime>0)&&(e[t]={input:{id:n.input.id,count:n.input.count},fuel:{id:n.fuel.id,count:n.fuel.count},output:{id:n.output.id,count:n.output.count},burnTime:n.burnTime,maxBurnTime:n.maxBurnTime,cookProgress:n.cookProgress,cookTime:n.cookTime});return e}deserialize(e){if(this.furnaces.clear(),e&&typeof e==`object`)for(let[t,n]of Object.entries(e)){let e=E();T(e.input,n.input?.id||0,n.input?.count||0),T(e.fuel,n.fuel?.id||0,n.fuel?.count||0),T(e.output,n.output?.id||0,n.output?.count||0),e.burnTime=n.burnTime||0,e.maxBurnTime=n.maxBurnTime||0,e.cookProgress=n.cookProgress||0,e.cookTime=n.cookTime||4,this.furnaces.set(t,e)}}removeFurnace(e,t,n){let r=`${e},${t},${n}`,i=this.furnaces.get(r);if(!i)return[];let a=[];return i.input.id>0&&i.input.count>0&&a.push({id:i.input.id,count:i.input.count}),i.fuel.id>0&&i.fuel.count>0&&a.push({id:i.fuel.id,count:i.fuel.count}),i.output.id>0&&i.output.count>0&&a.push({id:i.output.id,count:i.output.count}),this.furnaces.delete(r),this.activeKey===r&&this.close(),a}injectUI(){this.backdrop=document.createElement(`div`),this.backdrop.className=`mc-gui-backdrop`,this.backdrop.innerHTML=`<div class="mc-gui-window" id="mcFurnaceWindow"></div>`,document.body.appendChild(this.backdrop),this.windowEl=this.backdrop.querySelector(`#mcFurnaceWindow`),this.backdrop.addEventListener(`contextmenu`,e=>e.preventDefault()),this.backdrop.addEventListener(`mousedown`,e=>{e.target===this.backdrop&&this.close()})}update(e){let t=!1;for(let[n,r]of this.furnaces.entries()){r.burnTime>0&&(r.burnTime=Math.max(0,r.burnTime-e));let i=r.input.count>0?S[r.input.id]:null,a=i&&(r.output.count===0||r.output.id===i.outputId&&r.output.count<64);i&&a?(r.cookTime=i.cookTime,r.burnTime<=0&&r.fuel.count>0&&C[r.fuel.id]&&(r.maxBurnTime=C[r.fuel.id],r.burnTime=r.maxBurnTime,r.fuel.count--,r.fuel.count<=0&&T(r.fuel,0,0),n===this.activeKey&&(t=!0)),r.burnTime>0?(r.cookProgress+=e,r.cookProgress>=r.cookTime&&(r.cookProgress-=r.cookTime,r.input.count--,r.input.count<=0&&T(r.input,0,0),T(r.output,i.outputId,r.output.count+1),n===this.activeKey&&(t=!0,this.callbacks.onSmeltComplete?.(i.outputId)))):r.cookProgress=Math.max(0,r.cookProgress-e*2)):r.cookProgress=0}this.isOpen&&this.activeKey&&(t?this.render():this.updateProgressVisuals())}updateProgressVisuals(){if(!this.activeKey||!this.flameLitEl||!this.arrowLitEl)return;let e=this.getFurnace(this.activeKey),t=e.maxBurnTime>0?Math.min(1,e.burnTime/e.maxBurnTime):0,n=e.cookTime>0?Math.min(1,e.cookProgress/e.cookTime):0;this.flameLitEl.style.clipPath=`inset(${((1-t)*100).toFixed(1)}% 0 0 0)`,this.arrowLitEl.style.clipPath=`inset(0 ${((1-n)*100).toFixed(1)}% 0 0)`}bindSlotEvents(e,t,n){e.addEventListener(`mousedown`,e=>{e.preventDefault(),e.stopPropagation(),n(e.button===2,e.shiftKey),this.ui.renderHotbar(),this.render()}),e.addEventListener(`mouseenter`,()=>{this.hoveredSlotAction=()=>{n(!0,!1),this.ui.renderHotbar(),this.render()},t&&t.id>0&&t.count>0?(this.tooltipEl.textContent=t.name,this.tooltipEl.style.display=`block`):this.tooltipEl.style.display=`none`}),e.addEventListener(`mouseleave`,()=>{this.hoveredSlotAction=null,this.tooltipEl.style.display=`none`})}handleOutputInteract(e,t){if(!(e.id<=0||e.count<=0)){if(t)v(e,[this.ui.hotbar,this.ui.inventory]),this.callbacks.onTakeOutput?.();else if(this.cursor.id===0||this.cursor.count===0)T(this.cursor,e.id,e.count),T(e,0,0),this.callbacks.onTakeOutput?.();else if(this.cursor.id===e.id&&this.cursor.count<64){let t=Math.min(64-this.cursor.count,e.count);this.cursor.count+=t,e.count-=t,e.count<=0&&T(e,0,0),this.callbacks.onTakeOutput?.()}}}render(){if(!this.activeKey)return;let e=this.getFurnace(this.activeKey);this.windowEl.innerHTML=``,this.hoveredSlotAction=null,this.tooltipEl.style.display=`none`;let t=document.createElement(`div`);t.className=`mc-furnace-top`;let n=document.createElement(`div`);n.className=`mc-gui-label`,n.textContent=`Furnace`,t.appendChild(n);let r=document.createElement(`div`);r.className=`mc-furnace-grid`;let i=document.createElement(`div`);i.className=`mc-furnace-left`;let a=document.createElement(`div`);a.className=`mc-gui-slot`,h(a,e.input),this.bindSlotEvents(a,e.input,(t,n)=>{n&&!t?v(e.input,[this.ui.hotbar,this.ui.inventory]):_(e.input,this.cursor,t)}),i.appendChild(a);let o=document.createElement(`div`);o.className=`mc-flame-box`,o.innerHTML=`<div class="mc-flame-bg">${O}</div><div class="mc-flame-lit">${k}</div>`,this.flameLitEl=o.querySelector(`.mc-flame-lit`),i.appendChild(o);let s=document.createElement(`div`);s.className=`mc-gui-slot`,h(s,e.fuel),this.bindSlotEvents(s,e.fuel,(t,n)=>{n&&!t?v(e.fuel,[this.ui.hotbar,this.ui.inventory]):_(e.fuel,this.cursor,t)}),i.appendChild(s),r.appendChild(i);let c=document.createElement(`div`);c.className=`mc-arrow-box`,c.innerHTML=`<div class="mc-arrow-bg">${A}</div><div class="mc-arrow-lit">${j}</div>`,this.arrowLitEl=c.querySelector(`.mc-arrow-lit`),r.appendChild(c);let l=document.createElement(`div`);l.className=`mc-gui-slot output-big`,h(l,e.output),this.bindSlotEvents(l,e.output,(t,n)=>{this.handleOutputInteract(e.output,n)}),r.appendChild(l),t.appendChild(r),this.windowEl.appendChild(t);let u=document.createElement(`div`);u.className=`mc-inv-section`;let d=document.createElement(`div`);d.className=`mc-gui-label`,d.textContent=`Inventory`,u.appendChild(d);let f=(t,n)=>{let r=document.createElement(`div`);r.className=`mc-gui-grid-9`;for(let i=0;i<t.length;i++){let a=t[i],o=document.createElement(`div`);o.className=`mc-gui-slot`,h(o,a),this.bindSlotEvents(o,a,(t,r)=>{r&&!t?S[a.id]?v(a,[[e.input]]):C[a.id]?v(a,[[e.fuel]]):v(a,[n?this.ui.inventory:this.ui.hotbar]):_(a,this.cursor,t)}),r.appendChild(o)}return r};u.appendChild(f(this.ui.inventory,!1));let p=document.createElement(`div`);p.className=`mc-hotbar-gap`,u.appendChild(p),u.appendChild(f(this.ui.hotbar,!0)),this.windowEl.appendChild(u);let m=document.createElement(`div`);m.className=`mc-gui-footer-hint`,m.textContent=`Click: Pick/Place | [F] or Right-Click: Split / Place 1 | Shift+Click: Quick Load | [E]: Close`,this.windowEl.appendChild(m),this.updateProgressVisuals(),g(this.cursorEl,this.cursor)}open(e,t,n){this.callbacks.isBlocked?.()||(this.activeKey=`${e},${t},${n}`,this.getFurnace(this.activeKey),this.isOpen=!0,this.backdrop.classList.add(`open`),this.render(),document.pointerLockElement&&document.exitPointerLock(),this.callbacks.onStateChange?.(!0))}close(){this.isOpen&&(this.cursor.id>0&&this.cursor.count>0&&(this.ui.addBlockToInventory(this.cursor.id,this.cursor.count),T(this.cursor,0,0),this.ui.renderHotbar()),this.isOpen=!1,this.activeKey=null,this.backdrop.classList.remove(`open`),this.cursorEl.style.display=`none`,this.tooltipEl.style.display=`none`,this.hoveredSlotAction=null,this.callbacks.onStateChange?.(!1))}setupListeners(){window.addEventListener(`keydown`,e=>{this.isOpen&&(e.key===`Escape`||e.code===`KeyE`?(e.preventDefault(),e.stopImmediatePropagation(),this.close()):e.code===`KeyF`&&!e.repeat&&this.hoveredSlotAction&&(e.preventDefault(),e.stopImmediatePropagation(),this.hoveredSlotAction()))},!0)}};function N(){return{id:0,name:`Empty`,color:`transparent`,count:0}}function ee(e,t,n){if(!t||n<=0)e.id=0,e.name=`Empty`,e.color=`transparent`,e.count=0;else{let r=a[t]||{name:`Item #${t}`,color:`#888`};e.id=t,e.name=r.name,e.color=r.color,e.count=n}}function te(){return Array.from({length:27},()=>N())}var n=class{constructor(e,t={}){this.ui=e,this.callbacks=t,this.isOpen=!1,this.activeKey=null,this.chests=new Map,this.cursor=N(),this.hoveredSlotAction=null,d();let{cursorEl:n,tooltipEl:r}=m();this.cursorEl=n,this.tooltipEl=r,this.injectUI(),this.setupListeners()}getChest(e){return this.chests.has(e)||this.chests.set(e,te()),this.chests.get(e)}clear(){this.close(),this.chests.clear()}serialize(){let e={};for(let[t,n]of this.chests.entries())n.some(e=>e.id>0&&e.count>0)&&(e[t]=n.map(e=>({id:e.id,count:e.count})));return e}deserialize(e){if(this.chests.clear(),e&&typeof e==`object`)for(let[t,n]of Object.entries(e)){let e=te();if(Array.isArray(n))for(let t=0;t<Math.min(27,n.length);t++)ee(e[t],n[t]?.id||0,n[t]?.count||0);this.chests.set(t,e)}}removeChest(e,t,n){let r=`${e},${t},${n}`,i=this.chests.get(r);if(!i)return[];let a=[];for(let e of i)e.id>0&&e.count>0&&a.push({id:e.id,count:e.count});return this.chests.delete(r),this.activeKey===r&&this.close(),a}injectUI(){this.backdrop=document.createElement(`div`),this.backdrop.className=`mc-gui-backdrop`,this.backdrop.innerHTML=`<div class="mc-gui-window" id="mcChestWindow"></div>`,document.body.appendChild(this.backdrop),this.windowEl=this.backdrop.querySelector(`#mcChestWindow`),this.backdrop.addEventListener(`contextmenu`,e=>e.preventDefault()),this.backdrop.addEventListener(`mousedown`,e=>{e.target===this.backdrop&&this.close()})}bindSlotEvents(e,t,n){e.addEventListener(`mousedown`,e=>{e.preventDefault(),e.stopPropagation(),n(e.button===2,e.shiftKey),this.ui.renderHotbar(),this.render()}),e.addEventListener(`mouseenter`,()=>{this.hoveredSlotAction=()=>{n(!0,!1),this.ui.renderHotbar(),this.render()},t&&t.id>0&&t.count>0?(this.tooltipEl.textContent=t.name,this.tooltipEl.style.display=`block`):this.tooltipEl.style.display=`none`}),e.addEventListener(`mouseleave`,()=>{this.hoveredSlotAction=null,this.tooltipEl.style.display=`none`})}render(){if(!this.activeKey)return;let e=this.getChest(this.activeKey);this.windowEl.innerHTML=``,this.hoveredSlotAction=null,this.tooltipEl.style.display=`none`;let t=document.createElement(`div`);t.className=`mc-inv-section`;let n=document.createElement(`div`);n.className=`mc-gui-label`,n.textContent=`Chest`,t.appendChild(n);let r=document.createElement(`div`);r.className=`mc-gui-grid-9`;for(let t=0;t<27;t++){let n=e[t],i=document.createElement(`div`);i.className=`mc-gui-slot`,h(i,n),this.bindSlotEvents(i,n,(e,t)=>{t&&!e?v(n,[this.ui.hotbar,this.ui.inventory]):_(n,this.cursor,e)}),r.appendChild(i)}t.appendChild(r),this.windowEl.appendChild(t);let i=document.createElement(`div`);i.className=`mc-inv-section`;let a=document.createElement(`div`);a.className=`mc-gui-label`,a.textContent=`Inventory`,i.appendChild(a);let o=t=>{let n=document.createElement(`div`);n.className=`mc-gui-grid-9`;for(let r=0;r<t.length;r++){let i=t[r],a=document.createElement(`div`);a.className=`mc-gui-slot`,h(a,i),this.bindSlotEvents(a,i,(t,n)=>{n&&!t?v(i,[e]):_(i,this.cursor,t)}),n.appendChild(a)}return n};i.appendChild(o(this.ui.inventory));let s=document.createElement(`div`);s.className=`mc-hotbar-gap`,i.appendChild(s),i.appendChild(o(this.ui.hotbar)),this.windowEl.appendChild(i);let c=document.createElement(`div`);c.className=`mc-gui-footer-hint`,c.textContent=`Click: Pick/Place | [F] or Right-Click: Split / Place 1 | Shift+Click: Quick Move | [E]: Close`,this.windowEl.appendChild(c),g(this.cursorEl,this.cursor)}open(e,t,n){this.callbacks.isBlocked?.()||(this.activeKey=`${e},${t},${n}`,this.getChest(this.activeKey),this.isOpen=!0,this.backdrop.classList.add(`open`),this.render(),document.pointerLockElement&&document.exitPointerLock(),this.callbacks.onStateChange?.(!0))}close(){this.isOpen&&(this.cursor.id>0&&this.cursor.count>0&&(this.ui.addBlockToInventory(this.cursor.id,this.cursor.count),ee(this.cursor,0,0),this.ui.renderHotbar()),this.isOpen=!1,this.activeKey=null,this.backdrop.classList.remove(`open`),this.cursorEl.style.display=`none`,this.tooltipEl.style.display=`none`,this.hoveredSlotAction=null,this.callbacks.onStateChange?.(!1))}setupListeners(){window.addEventListener(`keydown`,e=>{this.isOpen&&(e.key===`Escape`||e.code===`KeyE`?(e.preventDefault(),e.stopImmediatePropagation(),this.close()):e.code===`KeyF`&&!e.repeat&&this.hoveredSlotAction&&(e.preventDefault(),e.stopImmediatePropagation(),this.hoveredSlotAction()))},!0)}},ne=1e3,re=1001,ie=1002,F=1003,ae=1004,oe=1005,se=1006,ce=1007,le=1008,ue=1009,I=1010,de=1011,fe=1012,pe=1013,me=1014,he=1015,ge=1016,_e=1017,et=1018,tt=1020,nt=35902,rt=35899,it=1021,at=1022,ot=1023,st=1026,ct=1027,lt=1028,ut=1029,dt=1030,ft=1031,pt=1033,mt=33776,ht=33777,gt=33778,_t=33779,L=35840,en=35841,tn=35842,nn=35843,R=36196,rn=37492,z=37496,an=37488,on=37489,sn=37490,cn=37491,ln=37808,un=37809,dn=37810,fn=37811,pn=37812,mn=37813,hn=37814,gn=37815,_n=37816,er=37817,tr=37818,nr=37819,rr=37820,ir=37821,ar=36492,or=36494,sr=36495,cr=36283,lr=36284,ur=36285,dr=36286,fr=2300,pr=2301,mr=2302,hr=2303,gr=2400,_r=2401,ei=2402,ti=3200,ni=`srgb`,ri=`srgb-linear`,ii=`linear`,ai=`srgb`,oi=7680,si=35044,ci=2e3;function li(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ui={};function di(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function fi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=fi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=fi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function pi(...e){let t=e.join(` `);t in ui||(ui[t]=!0,B(...e))}var mi={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},gi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_i=1234567,ea=Math.PI/180,ta=180/Math.PI;function na(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(gi[e&255]+gi[e>>8&255]+gi[e>>16&255]+gi[e>>24&255]+`-`+gi[t&255]+gi[t>>8&255]+`-`+gi[t>>16&15|64]+gi[t>>24&255]+`-`+gi[n&63|128]+gi[n>>8&255]+`-`+gi[n>>16&255]+gi[n>>24&255]+gi[r&255]+gi[r>>8&255]+gi[r>>16&255]+gi[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function ra(e,t){return(e%t+t)%t}function ia(e,t,n){return(1-n)*e+n*t}function aa(e){return 2**Math.floor(Math.log2(e))}function oa(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function sa(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=oa(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ca(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=oa(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var la={DEG2RAD:ea,RAD2DEG:ta,generateUUID:na,clamp:H,euclideanModulo:ra,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ia,damp:function(e,t,n,r){return ia(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ra(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(_i=e);let t=_i+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ea},radToDeg:function(e){return e*ta},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:aa,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ca,denormalize:sa},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ua=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fa.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return da.copy(this).projectOnVector(e),this.sub(da)}reflect(e){return this.sub(da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},da=new W,fa=new ua,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return pi(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pa.makeScale(e,t)),this}rotate(e){return pi(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pa.makeRotation(-e)),this}translate(e,t){return pi(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pa=new G,ma=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ha=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ga=function(){let e={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_a(e.r),e.g=_a(e.g),e.b=_a(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=eo(e.r),e.g=eo(e.g),e.b=eo(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ii:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ri]:{primaries:t,whitePoint:r,transfer:ii,toXYZ:ma,fromXYZ:ha,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:r,transfer:ai,toXYZ:ma,fromXYZ:ha,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),e}();function _a(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function eo(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var to,no=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{to===void 0&&(to=li(`canvas`)),to.width=e.width,to.height=e.height;let t=to.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=to}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=li(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_a(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_a(t[e]/255)*255):t[e]=_a(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ro=0,io=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ao(r[t].image)):e.push(ao(r[t]))}else e=ao(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ao(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?no.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var oo=0,so=new W,co=class e extends hi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=re,i=re,a=se,o=le,s=ot,c=ue,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=na(),this.name=``,this.source=new io(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ne:e.x-=Math.floor(e.x);break;case re:e.x=e.x<0?0:1;break;case ie:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ne:e.y-=Math.floor(e.y);break;case re:e.y=e.y<0?0:1;break;case ie:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};co.DEFAULT_IMAGE=null,co.DEFAULT_MAPPING=300,co.DEFAULT_ANISOTROPY=1;var lo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lo(0,0,e,t),this.scissorTest=!1,this.viewport=new lo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new co({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:se,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new io(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fo=class extends uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},po=class extends co{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=F,this.minFilter=F,this.wrapR=re,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},r=class extends co{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=F,this.minFilter=F,this.wrapR=re,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ho=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/go.setFromMatrixColumn(e,0).length(),i=1/go.setFromMatrixColumn(e,1).length(),a=1/go.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(es,e,ts)}lookAt(e,t,n){let r=this.elements;return is.subVectors(e,t),is.lengthSq()===0&&(is.z=1),is.normalize(),ns.crossVectors(n,is),ns.lengthSq()===0&&(Math.abs(n.z)===1?is.x+=1e-4:is.z+=1e-4,is.normalize(),ns.crossVectors(n,is)),ns.normalize(),rs.crossVectors(is,ns),r[0]=ns.x,r[4]=rs.x,r[8]=is.x,r[1]=ns.y,r[5]=rs.y,r[9]=is.y,r[2]=ns.z,r[6]=rs.z,r[10]=is.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*P,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*P,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*P,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=go.set(r[0],r[1],r[2]).length(),o=go.set(r[4],r[5],r[6]).length(),s=go.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_o.copy(this);let c=1/a,l=1/o,u=1/s;return _o.elements[0]*=c,_o.elements[1]*=c,_o.elements[2]*=c,_o.elements[4]*=l,_o.elements[5]*=l,_o.elements[6]*=l,_o.elements[8]*=u,_o.elements[9]*=u,_o.elements[10]*=u,t.setFromRotationMatrix(_o),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ci,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ci,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},go=new W,_o=new ho,es=new W(0,0,0),ts=new W(1,1,1),ns=new W,rs=new W,is=new W,as=new ho,os=new ua,ss=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return as.makeRotationFromQuaternion(e),this.setFromRotationMatrix(as,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return os.setFromEuler(this),this.setFromQuaternion(os,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER=`XYZ`;var cs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ls=0,us=new W,ds=new ua,fs=new ho,ps=new W,ms=new W,hs=new W,gs=new ua,_s=new W(1,0,0),ec=new W(0,1,0),tc=new W(0,0,1),nc={type:`added`},rc={type:`removed`},ic={type:`childadded`,child:null},ac={type:`childremoved`,child:null},oc=!0,sc=!0,cc=class e extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ls++}),this.uuid=na(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new ss,r=new ua,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ho},normalMatrix:{value:new G}}),this.matrix=new ho,this.matrixWorld=new ho,this.matrixAutoUpdate=oc,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(_s,e)}rotateY(e){return this.rotateOnAxis(ec,e)}rotateZ(e){return this.rotateOnAxis(tc,e)}translateOnAxis(e,t){return us.copy(e).applyQuaternion(this.quaternion),this.position.add(us.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_s,e)}translateY(e){return this.translateOnAxis(ec,e)}translateZ(e){return this.translateOnAxis(tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ps.copy(e):ps.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(ms,ps,this.up):fs.lookAt(ps,ms,this.up),this.quaternion.setFromRotationMatrix(fs),r&&(fs.extractRotation(r.matrixWorld),ds.setFromRotationMatrix(fs),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nc),ic.child=e,this.dispatchEvent(ic),ic.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rc),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nc),ic.child=e,this.dispatchEvent(ic),ic.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,hs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,gs,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),sc=e}};cc.DEFAULT_UP=new W(0,1,0);var lc=class extends cc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},uc={type:`move`},dc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pc={h:0,s:0,l:0},mc={h:0,s:0,l:0};function hc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ga.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ga.workingColorSpace){return this.r=e,this.g=t,this.b=n,ga.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ga.workingColorSpace){if(e=ra(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hc(i,r,e+1/3),this.g=hc(i,r,e),this.b=hc(i,r,e-1/3)}return ga.colorSpaceToWorking(this,r),this}setStyle(e,t=ni){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){let n=fc[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return ga.workingToColorSpace(gc.copy(this),e),Math.round(H(gc.r*255,0,255))*65536+Math.round(H(gc.g*255,0,255))*256+Math.round(H(gc.b*255,0,255))}getHexString(e=ni){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ga.workingColorSpace){ga.workingToColorSpace(gc.copy(this),t);let n=gc.r,r=gc.g,i=gc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ga.workingColorSpace){return ga.workingToColorSpace(gc.copy(this),t),e.r=gc.r,e.g=gc.g,e.b=gc.b,e}getStyle(e=ni){ga.workingToColorSpace(gc.copy(this),e);let t=gc.r,n=gc.g,r=gc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pc),this.setHSL(pc.h+e,pc.s+t,pc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pc),e.getHSL(mc),pc.s===0&&(pc.h=mc.h),mc.s===0&&(mc.h=pc.h);let n=ia(pc.h,mc.h,t),r=ia(pc.s,mc.s,t),i=ia(pc.l,mc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gc=new K;K.NAMES=fc;var _c=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},el=class extends cc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},tl=new W,nl=new W,rl=new W,il=new W,al=new W,ol=new W,sl=new W,cl=new W,ll=new W,ul=new W,dl=new lo,fl=new lo,pl=new lo,ml=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),tl.subVectors(e,t),r.cross(tl);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){tl.subVectors(r,t),nl.subVectors(n,t),rl.subVectors(e,t);let a=tl.dot(tl),o=tl.dot(nl),s=tl.dot(rl),c=nl.dot(nl),l=nl.dot(rl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,il)!==null&&il.x>=0&&il.y>=0&&il.x+il.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,il)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,il.x),s.addScaledVector(a,il.y),s.addScaledVector(o,il.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return dl.setScalar(0),fl.setScalar(0),pl.setScalar(0),dl.fromBufferAttribute(e,t),fl.fromBufferAttribute(e,n),pl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dl,i.x),a.addScaledVector(fl,i.y),a.addScaledVector(pl,i.z),a}static isFrontFacing(e,t,n,r){return tl.subVectors(n,t),nl.subVectors(e,t),tl.cross(nl).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tl.subVectors(this.c,this.b),nl.subVectors(this.a,this.b),tl.cross(nl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;al.subVectors(r,n),ol.subVectors(i,n),cl.subVectors(e,n);let s=al.dot(cl),c=ol.dot(cl);if(s<=0&&c<=0)return t.copy(n);ll.subVectors(e,r);let l=al.dot(ll),u=ol.dot(ll);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(al,a);ul.subVectors(e,i);let f=al.dot(ul),p=ol.dot(ul);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ol,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(al,a).addScaledVector(ol,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hl=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_l.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_l.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_l.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_l):_l.fromBufferAttribute(r,t),_l.applyMatrix4(e.matrixWorld),this.expandByPoint(_l);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),eu.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),eu.copy(e.boundingBox)),eu.applyMatrix4(e.matrixWorld),this.union(eu)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_l),_l.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(su),cu.subVectors(this.max,su),tu.subVectors(e.a,su),nu.subVectors(e.b,su),ru.subVectors(e.c,su),!fu(du,tu,nu,ru,cu)))return!1;iu.subVectors(nu,tu),au.subVectors(ru,nu),ou.subVectors(tu,ru);let t=[0,-iu.z,iu.y,0,-au.z,au.y,0,-ou.z,ou.y,iu.z,0,-iu.x,au.z,0,-au.x,ou.z,0,-ou.x,-iu.y,iu.x,0,-au.y,au.x,0,-ou.y,ou.x,0];return fu(t,tu,nu,ru,cu)?(lu.crossVectors(iu,au),t=[lu.x,lu.y,lu.z],fu(t,tu,nu,ru,cu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_l).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_l).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gl)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gl=[new W,new W,new W,new W,new W,new W,new W,new W],_l=new W,eu=new hl,tu=new W,nu=new W,ru=new W,iu=new W,au=new W,ou=new W,su=new W,cu=new W,lu=new W,uu=new W,du=[1,0,0,0,1,0,0,0,1];function fu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){uu.fromArray(e,a);let o=i.x*Math.abs(uu.x)+i.y*Math.abs(uu.y)+i.z*Math.abs(uu.z),s=t.dot(uu),c=n.dot(uu),l=r.dot(uu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pu=new W,mu=new U,hu=0,gu=class extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=si,this.updateRanges=[],this.gpuType=he,this.version=0,this._normalizationScale=e===void 0?void 0:oa(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.applyMatrix3(e),this.setXY(t,mu.x,mu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyMatrix3(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyMatrix4(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyNormalMatrix(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.transformDirection(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?sa(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ca(e,this.array):Math.round(e*t)}},_u=class extends gu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ed=class extends gu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},td=class extends gu{constructor(e,t,n){super(new Float32Array(e),t,n)}},nd=new hl,rd=new W,id=new W,ad=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?nd.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rd.subVectors(e,this.center);let t=rd.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(rd,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rd.copy(e.center).add(id)),this.expandByPoint(rd.copy(e.center).sub(id)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},od=0,sd=new ho,cd=new cc,ld=new W,ud=new hl,dd=new hl,fd=new W,pd=new W,md=new W,hd=class e extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=na(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ed:_u)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sd.makeRotationFromQuaternion(e),this.applyMatrix4(sd),this}rotateX(e){return sd.makeRotationX(e),this.applyMatrix4(sd),this}rotateY(e){return sd.makeRotationY(e),this.applyMatrix4(sd),this}rotateZ(e){return sd.makeRotationZ(e),this.applyMatrix4(sd),this}translate(e,t,n){return sd.makeTranslation(e,t,n),this.applyMatrix4(sd),this}scale(e,t,n){return sd.makeScale(e,t,n),this.applyMatrix4(sd),this}lookAt(e){return cd.lookAt(e),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ld).negate(),this.translate(ld.x,ld.y,ld.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new td(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ud.setFromBufferAttribute(n),this.morphTargetsRelative?(pd.addVectors(this.boundingBox.min,ud.min),md.addVectors(this.boundingBox.max,ud.max),this.boundingBox.expandByPoint(pd),this.boundingBox.expandByPoint(md)):(this.boundingBox.expandByPoint(ud.min),this.boundingBox.expandByPoint(ud.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ad);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(ud.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dd.setFromBufferAttribute(n),this.morphTargetsRelative?(pd.addVectors(ud.min,dd.min),md.addVectors(ud.max,dd.max),ud.expandByPoint(pd),ud.expandByPoint(md)):(ud.expandByPoint(dd.min),ud.expandByPoint(dd.max))}ud.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fd.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fd));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fd.fromBufferAttribute(a,t),o&&(ld.fromBufferAttribute(e,t),fd.add(ld)),r=Math.max(r,n.distanceToSquared(fd))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gu(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fd.fromBufferAttribute(e,t),fd.normalize(),e.setXYZ(t,fd.x,fd.y,fd.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gu(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},gd=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=si,this.updateRanges=[],this.version=0,this.uuid=na()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_d(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_d(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _d(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=na()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ef=new W,tf=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:oa(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ef.fromBufferAttribute(this,t),ef.applyMatrix4(e),this.setXYZ(t,ef.x,ef.y,ef.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ef.fromBufferAttribute(this,t),ef.applyNormalMatrix(e),this.setXYZ(t,ef.x,ef.y,ef.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ef.fromBufferAttribute(this,t),ef.transformDirection(e),this.setXYZ(t,ef.x,ef.y,ef.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){di(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new gu(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){di(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?sa(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ca(e,this.data.array):Math.round(e*t)}},nf=new W,rf=new W,af=new G,of=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=nf.subVectors(n,t).cross(rf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(nf),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||af.getNormalMatrix(e),r=this.coplanarPoint(nf).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sf=0,cf=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=na(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new of().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},lf=class extends cf{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uf,df=new W,ff=new W,pf=new W,mf=new U,hf=new U,gf=new ho,_f=new W,ep=new W,tp=new W,np=new U,rp=new U,ip=new U,ap=class extends cc{constructor(e=new lf){if(super(),this.isSprite=!0,this.type=`Sprite`,uf===void 0){uf=new hd;let e=new gd(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);uf.setIndex([0,1,2,0,2,3]),uf.setAttribute(`position`,new tf(e,3,0,!1)),uf.setAttribute(`uv`,new tf(e,2,3,!1))}this.geometry=uf,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ff.setFromMatrixScale(this.matrixWorld),gf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pf.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ff.multiplyScalar(-pf.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;op(_f.set(-.5,-.5,0),pf,a,ff,r,i),op(ep.set(.5,-.5,0),pf,a,ff,r,i),op(tp.set(.5,.5,0),pf,a,ff,r,i),np.set(0,0),rp.set(1,0),ip.set(1,1);let o=e.ray.intersectTriangle(_f,ep,tp,!1,df);if(o===null&&(op(ep.set(-.5,.5,0),pf,a,ff,r,i),rp.set(0,1),(o=e.ray.intersectTriangle(_f,tp,ep,!1,df))===null))return;let s=e.ray.origin.distanceTo(df);s<e.near||s>e.far||t.push({distance:s,point:df.clone(),uv:ml.getInterpolation(df,_f,ep,tp,np,rp,ip,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function op(e,t,n,r,i,a){mf.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?hf.copy(mf):(hf.x=a*mf.x-i*mf.y,hf.y=i*mf.x+a*mf.y),e.copy(t),e.x+=hf.x,e.y+=hf.y,e.applyMatrix4(gf)}var sp=new W,cp=new W,lp=new W,up=new W,dp=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sp)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sp.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sp.copy(this.origin).addScaledVector(this.direction,t),sp.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cp.copy(e).add(t).multiplyScalar(.5),lp.copy(t).sub(e).normalize(),up.copy(this.origin).sub(cp);let i=e.distanceTo(t)*.5,a=-this.direction.dot(lp),o=up.dot(this.direction),s=-up.dot(lp),c=up.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cp).addScaledVector(lp,d),f}intersectSphere(e,t){if(e.radius<0)return null;sp.subVectors(e.center,this.origin);let n=sp.dot(this.direction),r=sp.dot(sp)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sp)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,P=1/w,ne=T-ee*D,re=E-te*D,ie=O-ee*A,F=k-te*A,ae=j-ee*N,oe=M-te*N,se=ae*F-oe*ie,ce=ne*oe-re*ae,le=ie*re-F*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let I=P*(se*D+ce*A+le*N);return(ue>0?I<0:I>0)?null:this.at(I/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},q=class extends cf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fp=new ho,pp=new dp,mp=new ad,hp=new W,gp=new W,_p=new W,em=new W,tm=new W,nm=new W,rm=new W,im=new U,am=new U,om=new U,sm=new lo,cm=new lo,lm=new W,um=new W,J=class extends cc{constructor(e=new hd,t=new q){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){cm.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(sm.fromBufferAttribute(a[e],t),o?cm.addScaledVector(sm,r):cm.addScaledVector(sm.sub(n),r))}n.add(cm)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mp.copy(n.boundingSphere),mp.applyMatrix4(i),pp.copy(e.ray).recast(e.near),mp.containsPoint(pp.origin)===!1&&(pp.intersectSphere(mp,hp)===null||pp.origin.distanceToSquared(hp)>(e.far-e.near)**2)||(fp.copy(i).invert(),pp.copy(e.ray).applyMatrix4(fp),(n.boundingBox===null||pp.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pp)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=dm(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=dm(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=dm(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=dm(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function dm(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gp),e.getVertexAttribute(`position`,c,_p),e.getVertexAttribute(`position`,l,em);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;um.copy(s),um.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(um);return c<n.near||c>n.far?null:{distance:c,point:um.clone(),object:e}}(e,t,n,r,gp,_p,em,lm);if(u){let t=new W;ml.getBarycoord(lm,gp,_p,em,t),i&&(e.getVertexAttribute(`uv`,s,im),e.getVertexAttribute(`uv`,c,am),e.getVertexAttribute(`uv`,l,om),u.uv=new U().addScaledVector(im,t.x).addScaledVector(am,t.y).addScaledVector(om,t.z)),a&&(e.getVertexAttribute(`uv1`,s,im),e.getVertexAttribute(`uv1`,c,am),e.getVertexAttribute(`uv1`,l,om),u.uv1=new U().addScaledVector(im,t.x).addScaledVector(am,t.y).addScaledVector(om,t.z)),o&&(e.getVertexAttribute(`normal`,s,tm),e.getVertexAttribute(`normal`,c,nm),e.getVertexAttribute(`normal`,l,rm),u.normal=new W().addScaledVector(tm,t.x).addScaledVector(nm,t.y).addScaledVector(rm,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};ml.getNormal(gp,_p,em,n.normal),u.face=n,u.barycoord=t}return u}var fm=class extends co{constructor(e=null,t=1,n=1,r,i,a,o,s,c=F,l=F,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pm=class extends gu{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mm=new ho,hm=new ho,gm=[],_m=new hl,eh=new ho,th=new J,nh=new ad,rh=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pm(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,eh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hl),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mm),_m.copy(e.boundingBox).applyMatrix4(mm),this.boundingBox.union(_m)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ad),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mm),nh.copy(e.boundingSphere).applyMatrix4(mm),this.boundingSphere.union(nh)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(th.geometry=this.geometry,th.material=this.material,th.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nh.copy(this.boundingSphere),nh.applyMatrix4(n),e.ray.intersectsSphere(nh)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,mm),hm.multiplyMatrices(n,mm),th.matrixWorld=hm,th.raycast(e,gm);for(let e=0,n=gm.length;e<n;e++){let n=gm[e];n.instanceId=i,n.object=this,t.push(n)}gm.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fm(new Float32Array(r*this.count),r,this.count,lt,he));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ih=new ad,ah=new U(.5,.5),oh=new W,sh=class{constructor(e=new of,t=new of,n=new of,r=new of,i=new of,a=new of){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ih.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ih.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ih)}intersectsSprite(e){return ih.center.set(0,0,0),ih.radius=.7071067811865476+ah.distanceTo(e.center),ih.applyMatrix4(e.matrixWorld),this.intersectsSphere(ih)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oh.x=r.normal.x>0?e.max.x:e.min.x,oh.y=r.normal.y>0?e.max.y:e.min.y,oh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ch=new ho,lh=class e{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sh),n[e].setFromProjectionMatrix(ch,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sh),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uh=class extends cf{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dh=new W,fh=new W,ph=new ho,mh=new dp,hh=new ad,gh=new W,_h=new W,eg=class extends cc{constructor(e=new hd,t=new uh){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)dh.fromBufferAttribute(t,e-1),fh.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=dh.distanceTo(fh);e.setAttribute(`lineDistance`,new td(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hh.copy(n.boundingSphere),hh.applyMatrix4(r),hh.radius+=i,e.ray.intersectsSphere(hh)===!1)return;ph.copy(r).invert(),mh.copy(e.ray).applyMatrix4(ph);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=tg(this,e,mh,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=tg(this,e,mh,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=tg(this,e,mh,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=tg(this,e,mh,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tg(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(dh.fromBufferAttribute(s,i),fh.fromBufferAttribute(s,a),n.distanceSqToSegment(dh,fh,gh,_h)>r)return;gh.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(gh);if(!(c<t.near||c>t.far))return{distance:c,point:_h.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ng=new W,rg=new W,ig=class extends eg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ng.fromBufferAttribute(t,e),rg.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ng.distanceTo(rg);e.setAttribute(`lineDistance`,new td(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ag=class extends co{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},og=class extends co{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sg=class extends co{constructor(e,t,n=me,r,i,a,o=F,s=F,c,l=st,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cg=class extends sg{constructor(e,t=me,n=301,r,i,a=F,o=F,s,c=st){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lg=class extends co{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ug=class e extends hd{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new td(c,3)),this.setAttribute(`normal`,new td(l,3)),this.setAttribute(`uv`,new td(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dg=new W,fg=new W,pg=new W,mg=new ml,hg=class extends hd{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(ea*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=mg;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),mg.getNormal(pg),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=mg[s[e]],d=mg[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(pg.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:pg.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;dg.fromBufferAttribute(i,t),fg.fromBufferAttribute(i,n),u.push(dg.x,dg.y,dg.z),u.push(fg.x,fg.y,fg.z)}this.setAttribute(`position`,new td(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},gg=class e extends hd{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new td(p,3)),this.setAttribute(`normal`,new td(m,3)),this.setAttribute(`uv`,new td(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_g=class e extends hd{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new td(p,3)),this.setAttribute(`normal`,new td(m,3)),this.setAttribute(`uv`,new td(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function e_(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(n_(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(n_(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function t_(e){let t={};for(let n=0;n<e.length;n++){let r=e_(e[n]);for(let e in r)t[e]=r[e]}return t}function n_(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function r_(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ga.workingColorSpace}var i_={clone:e_,merge:t_},a_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,s_=class extends cf{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a_,this.fragmentShader=o_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=e_(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new lo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ho().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},c_=class extends s_{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},l_=class extends cf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ti,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},u_=class extends cf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function d_(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function f_(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var p_=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},m_=class extends p_{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gr,endingEnd:gr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _r:i=e,o=2*t-n;break;case ei:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _r:a=e,s=2*n-t;break;case ei:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},h_=class extends p_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},g_=class extends p_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},__=class extends p_{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=n1(n,t,g,y,r);i[p]=e1(x,o,_,b,m)}return i}};function e1(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function t1(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function n1(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=e1(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=t1(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var r1=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=d_(t,this.TimeBufferType),this.values=d_(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:d_(e.times,Array),values:d_(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),f_(e.settings)&&(n.settings={inTangents:d_(e.settings.inTangents,Array),outTangents:d_(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new g_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new h_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new m_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new __(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case pr:t=this.InterpolantFactoryMethodLinear;break;case mr:t=this.InterpolantFactoryMethodSmooth;break;case hr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return mr;case this.InterpolantFactoryMethodBezier:return hr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;f_(this.settings)&&(i1(this.settings.inTangents,e),i1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;f_(this.settings)&&(a1(this.settings.inTangents,e),a1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,f_(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function i1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function a1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}r1.prototype.ValueTypeName=``,r1.prototype.TimeBufferType=Float32Array,r1.prototype.ValueBufferType=Float32Array,r1.prototype.DefaultInterpolation=pr;var o1=class extends r1{constructor(e,t,n){super(e,t,n)}};o1.prototype.ValueTypeName=`bool`,o1.prototype.ValueBufferType=Array,o1.prototype.DefaultInterpolation=fr,o1.prototype.InterpolantFactoryMethodLinear=void 0,o1.prototype.InterpolantFactoryMethodSmooth=void 0;var s1=class extends r1{constructor(e,t,n,r){super(e,t,n,r)}};s1.prototype.ValueTypeName=`color`;var c1=class extends r1{constructor(e,t,n,r){super(e,t,n,r)}};c1.prototype.ValueTypeName=`number`;var l1=class extends p_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ua.slerpFlat(i,0,a,c-o,a,c,s);return i}},u1=class extends r1{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new l1(this.times,this.values,this.getValueSize(),e)}};u1.prototype.ValueTypeName=`quaternion`,u1.prototype.InterpolantFactoryMethodSmooth=void 0;var d1=class extends r1{constructor(e,t,n){super(e,t,n)}};d1.prototype.ValueTypeName=`string`,d1.prototype.ValueBufferType=Array,d1.prototype.DefaultInterpolation=fr,d1.prototype.InterpolantFactoryMethodLinear=void 0,d1.prototype.InterpolantFactoryMethodSmooth=void 0;var f1=class extends r1{constructor(e,t,n,r){super(e,t,n,r)}};f1.prototype.ValueTypeName=`vector`;var p1=class extends cc{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},m1=new ho,h1=new W,g1=new W,_1=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=ue,this.map=null,this.mapPass=null,this.matrix=new ho,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sh,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new lo(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;h1.setFromMatrixPosition(e.matrixWorld),t.position.copy(h1),g1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(g1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){m1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(m1,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(m1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},e0=new W,t0=new ua,n0=new W,r0=class extends cc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ho,this.projectionMatrix=new ho,this.projectionMatrixInverse=new ho,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(e0,t0,n0),n0.x===1&&n0.y===1&&n0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(e0,t0,n0.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(e0,t0,n0),n0.x===1&&n0.y===1&&n0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(e0,t0,n0.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},i0=new W,a0=new U,o0=new U,s0=class extends r0{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){i0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(i0.x,i0.y).multiplyScalar(-e/i0.z),i0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(i0.x,i0.y).multiplyScalar(-e/i0.z)}getViewSize(e,t){return this.getViewBounds(e,a0,o0),t.subVectors(o0,a0)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ea*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},c0=class extends r0{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},l0=class extends _1{constructor(){super(new c0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},u0=class extends p1{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(cc.DEFAULT_UP),this.updateMatrix(),this.target=new cc,this.shadow=new l0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},d0=class extends p1{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},f0=-90,p0=1,m0=class extends cc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new s0(f0,p0,e,t);r.layers=this.layers,this.add(r);let i=new s0(f0,p0,e,t);i.layers=this.layers,this.add(i);let a=new s0(f0,p0,e,t);a.layers=this.layers,this.add(a);let o=new s0(f0,p0,e,t);o.layers=this.layers,this.add(o);let s=new s0(f0,p0,e,t);s.layers=this.layers,this.add(s);let c=new s0(f0,p0,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},h0=class extends s0{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},g0=RegExp(`[\\[\\]\\.:\\/]`,`g`),_0=`[^\\[\\]\\.:\\/]`,ev=`((?:WC+[\\/:])*)`.replace(`WC`,_0),tv=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_0),nv=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_0),rv=RegExp(`^`+ev+`([^\\[\\]:\\/]+)?`+tv+nv+`$`),iv=[`material`,`materials`,`bones`,`map`],av=[`__proto__`,`constructor`,`prototype`],ov=class{constructor(e,t,n){let r=n||sv.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sv=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(g0,``)}static parseTrackName(e){let t=rv.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);iv.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(av.includes(r)||av.includes(n.objectIndex)||av.includes(i)||av.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function cv(e,t,n,r){let i=function(e){switch(e){case ue:case I:return{byteLength:1,components:1};case fe:case de:case ge:return{byteLength:2,components:1};case _e:case et:return{byteLength:2,components:4};case me:case pe:case he:return{byteLength:4,components:1};case nt:case rt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case it:return e*t;case lt:case ut:return e*t/i.components*i.byteLength;case dt:case ft:return e*t*2/i.components*i.byteLength;case at:return e*t*3/i.components*i.byteLength;case ot:case pt:return e*t*4/i.components*i.byteLength;case mt:case ht:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case en:case nn:return Math.max(e,16)*Math.max(t,8)/4;case L:case tn:return Math.max(e,8)*Math.max(t,8)/2;case R:case rn:case an:case on:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case z:case sn:case cn:case ln:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case un:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case dn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case mn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _n:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case er:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ir:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ar:case or:case sr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cr:case lr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ur:case dr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}sv.Composite=ov,sv.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},sv.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},sv.prototype.GetterByBindingType=[sv.prototype._getValue_direct,sv.prototype._getValue_array,sv.prototype._getValue_arrayElement,sv.prototype._getValue_toArray],sv.prototype.SetterByBindingTypeAndVersioning=[[sv.prototype._setValue_direct,sv.prototype._setValue_direct_setNeedsUpdate,sv.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sv.prototype._setValue_array,sv.prototype._setValue_array_setNeedsUpdate,sv.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sv.prototype._setValue_arrayElement,sv.prototype._setValue_arrayElement_setNeedsUpdate,sv.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sv.prototype._setValue_fromArray,sv.prototype._setValue_fromArray_setNeedsUpdate,sv.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function lv(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function uv(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},dv=class extends fo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ag(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ug(5,5,5),i=new s_({name:`CubemapFromEquirect`,uniforms:e_(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=se),new m0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fv=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new m0(1,10,null),this._boxMesh=new J(new ug(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gv(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hv(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pv(e,t,n){return new dv(e,{minFilter:le,generateMipmaps:t,type:ge,colorSpace:ri,depthBuffer:n})}function mv(e,t,n){return new s_({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hv(e){return mv(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gv(e){return mv(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _v=256,ey=256,ty=512,ny=class{constructor(e){this._cubeMapGenerator=new fv(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(aa(6/i),16),_v),o=Math.min(2*a,ey),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pv(a,!1,!1),n.texture.minFilter=se);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mv(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(aa(n),ey),ty);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pv(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},ry={basic:{uniforms:t_([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:t_([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:t_([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:t_([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:t_([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:t_([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:t_([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:t_([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:t_([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:t_([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:t_([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:t_([X.common,X.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:t_([X.lights,X.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};ry.physical={uniforms:t_([ry.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var iy={r:0,b:0,g:0},ay=new ho,oy=new G;oy.set(-1,0,0,0,1,0,0,0,1);function sy(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ny(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(iy,r_(e)),n.buffers.color.setClear(iy.r,iy.g,iy.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new J(new ug(1,1,1),new s_({name:`BackgroundCubeMaterial`,uniforms:e_(ry.backgroundCube.uniforms),vertexShader:ry.backgroundCube.vertexShader,fragmentShader:ry.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ay.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(oy),l.material.toneMapped=ga.getTransfer(i.colorSpace)!==ai,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new J(new gg(2,2),new s_({name:`BackgroundMaterial`,uniforms:e_(ry.background.uniforms),vertexShader:ry.background.vertexShader,fragmentShader:ry.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ga.getTransfer(i.colorSpace)!==ai,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function cy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ly(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function uy(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function dy(e){let t=this,n=null,r=0,i=!1,a=!1,o=new of,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fy=256,py=3,my=20,hy=256,gy=16,_y=3,e2=new W,t2=new K,n2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fv(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=e2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(t2));let h=new m0(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fy,aa(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pv(e,!1,!1),n=Math.log2(e)-py;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pv(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mv(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=mv(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gy);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_y)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hy*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mv(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${my}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function r2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new n2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new n2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new dv(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function i2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&pi(`WebGLRenderer: `+e+` extension not supported.`),t}}}function a2(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ed:_u)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function o2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function s2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function c2(e,t,n){let r=new WeakMap,i=new lo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new po(h,p,m,u);g.type=he,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function l2(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var u2={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function d2(e,t,n,r,i,a){let o=new fo(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new hd;u.setAttribute(`position`,new td([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new td([0,2,0,0,2,0],2));let d=new c_({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new J(u,d),p=new c0(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new fo(t,n,{type:ge,depthBuffer:!1,stencilBuffer:!1}),c=new fo(t,n,{type:ge,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sg(t,n),a===!0&&(l.format=ct,l.type=tt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ga.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=u2[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var f2=new co,p2=new sg(1,1),m2=new cg(1),h2=new po,g2=new r,_2=new ag,e4=[],t4=[],n4=new Float32Array(16),r4=new Float32Array(9),i4=new Float32Array(4);function a4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=e4[i];if(a===void 0&&(a=new Float32Array(i),e4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function o4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function s4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function c4(e,t){let n=t4[t];n===void 0&&(n=new Int32Array(t),t4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function l4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function u4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o4(n,t))return;e.uniform2fv(this.addr,t),s4(n,t)}}function d4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(o4(n,t))return;e.uniform3fv(this.addr,t),s4(n,t)}}function f4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o4(n,t))return;e.uniform4fv(this.addr,t),s4(n,t)}}function p4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),s4(n,t)}else{if(o4(n,r))return;i4.set(r),e.uniformMatrix2fv(this.addr,!1,i4),s4(n,r)}}function m4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),s4(n,t)}else{if(o4(n,r))return;r4.set(r),e.uniformMatrix3fv(this.addr,!1,r4),s4(n,r)}}function h4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),s4(n,t)}else{if(o4(n,r))return;n4.set(r),e.uniformMatrix4fv(this.addr,!1,n4),s4(n,r)}}function g4(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o4(n,t))return;e.uniform2iv(this.addr,t),s4(n,t)}}function e3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o4(n,t))return;e.uniform3iv(this.addr,t),s4(n,t)}}function t3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o4(n,t))return;e.uniform4iv(this.addr,t),s4(n,t)}}function n3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function r3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o4(n,t))return;e.uniform2uiv(this.addr,t),s4(n,t)}}function i3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o4(n,t))return;e.uniform3uiv(this.addr,t),s4(n,t)}}function a3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o4(n,t))return;e.uniform4uiv(this.addr,t),s4(n,t)}}function o3(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function s3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?o3(p2):f2,n.setTexture2D(t||a,i)}function c3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||g2,i)}function l3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?o3(m2):_2,n.setTextureCube(t||a,i)}function u3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||h2,i)}function d3(e,t){e.uniform1fv(this.addr,t)}function f3(e,t){let n=a4(t,this.size,2);e.uniform2fv(this.addr,n)}function p3(e,t){let n=a4(t,this.size,3);e.uniform3fv(this.addr,n)}function m3(e,t){let n=a4(t,this.size,4);e.uniform4fv(this.addr,n)}function h3(e,t){let n=a4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function g3(e,t){let n=a4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _3(e,t){let n=a4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function e6(e,t){e.uniform1iv(this.addr,t)}function t6(e,t){e.uniform2iv(this.addr,t)}function n6(e,t){e.uniform3iv(this.addr,t)}function r6(e,t){e.uniform4iv(this.addr,t)}function i6(e,t){e.uniform1uiv(this.addr,t)}function a6(e,t){e.uniform2uiv(this.addr,t)}function o6(e,t){e.uniform3uiv(this.addr,t)}function s6(e,t){e.uniform4uiv(this.addr,t)}function c6(e,t,n){let r=this.cache,i=t.length,a=c4(n,i),o;o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?o3(p2):f2;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function l6(e,t,n){let r=this.cache,i=t.length,a=c4(n,i);o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||g2,a[e])}function u6(e,t,n){let r=this.cache,i=t.length,a=c4(n,i),o;o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?o3(m2):_2;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function d6(e,t,n){let r=this.cache,i=t.length,a=c4(n,i);o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||h2,a[e])}var f6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return l4;case 35664:return u4;case 35665:return d4;case 35666:return f4;case 35674:return p4;case 35675:return m4;case 35676:return h4;case 5124:case 35670:return g4;case 35667:case 35671:return _4;case 35668:case 35672:return e3;case 35669:case 35673:return t3;case 5125:return n3;case 36294:return r3;case 36295:return i3;case 36296:return a3;case 35678:case 36198:case 36298:case 36306:case 35682:return s3;case 35679:case 36299:case 36307:return c3;case 35680:case 36300:case 36308:case 36293:return l3;case 36289:case 36303:case 36311:case 36292:return u3}}(t.type)}},p6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return d3;case 35664:return f3;case 35665:return p3;case 35666:return m3;case 35674:return h3;case 35675:return g3;case 35676:return _3;case 5124:case 35670:return e6;case 35667:case 35671:return t6;case 35668:case 35672:return n6;case 35669:case 35673:return r6;case 5125:return i6;case 36294:return a6;case 36295:return o6;case 36296:return s6;case 35678:case 36198:case 36298:case 36306:case 35682:return c6;case 35679:case 36299:case 36307:return l6;case 35680:case 36300:case 36308:case 36293:return u6;case 36289:case 36303:case 36311:case 36292:return d6}}(t.type)}},m6=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},h6=/(\w+)(\])?(\[|\.)?/g;function g6(e,t){e.seq.push(t),e.map[t.id]=t}function _6(e,t,n){let r=e.name,i=r.length;for(h6.lastIndex=0;;){let a=h6.exec(r),o=h6.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){g6(n,l===void 0?new f6(s,e,t):new p6(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new m6(s),g6(n,e)),n=e}}}var eb=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tb(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nb=37297,rb=0,ib=new G;function ab(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ob={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sb=new W;function cb(e){return e!==``}function lb(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ub(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var db=/^[ \t]*#include +<([\w\d./]+)>/gm;function fb(e){return e.replace(db,pb)}function pb(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fb(n)}var mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hb(e){return e.replace(mb,gb)}function gb(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _b(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var e8={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},t8={302:`ENVMAP_MODE_REFRACTION`},n8={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function r8(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return e8[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:t8[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:n8[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cb).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cb).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cb).join(`
`)).length>0&&(g+=`
`)):(h=[_b(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cb).join(`
`),g=[_b(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ob[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){ga._getMatrix(ib,ga.workingColorSpace,e);let t=`mat3( ${ib.elements.map(e=>e.toFixed(4))} )`;switch(ga.getTransfer(e)){case ii:return[t,`LinearTransferOETF`];case ai:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ga.getLuminanceCoefficients(sb),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sb.x.toFixed(4)}, ${sb.y.toFixed(4)}, ${sb.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cb).join(`
`)),o=fb(o),o=lb(o,n),o=ub(o,n),s=fb(s),s=lb(s,n),s=ub(s,n),o=hb(o),s=hb(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tb(i,i.VERTEX_SHADER,v),x=tb(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ab(i,b,`vertex`),n=ab(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new eb(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nb)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var i8=0,a8=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new o8(e),t.set(e,n)),n}},o8=class{constructor(e){this.id=i8++,this.code=e,this.usedTimes=0}};function s8(e,t,n,r,i,a){let o=new cs,s=new a8,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ry[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,F=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,I=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,et=I&&!!i.anisotropyMap,tt=de&&!!i.clearcoatMap,nt=de&&!!i.clearcoatNormalMap,rt=de&&!!i.clearcoatRoughnessMap,it=fe&&!!i.diffuseRoughnessMap,at=he&&!!i.iridescenceMap,ot=he&&!!i.iridescenceThicknessMap,st=ge&&!!i.sheenColorMap,ct=ge&&!!i.sheenRoughnessMap,lt=!!i.specularMap,ut=!!i.specularColorMap,dt=!!i.specularIntensityMap,ft=_e&&!!i.transmissionMap,pt=_e&&!!i.thicknessMap,mt=!!i.gradientMap,ht=!!i.alphaMap,gt=i.alphaTest>0,_t=!!i.alphaHash,L=!!i.extensions,en=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(en=e.toneMapping);let tn=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,nn={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ga.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?tn.length-1:null,envMapSize:re?tn[0].width:null,aoMap:ie,lightMap:F,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:I,anisotropyMap:et,clearcoat:de,clearcoatMap:tt,clearcoatNormalMap:nt,clearcoatRoughnessMap:rt,diffuseRoughness:fe,diffuseRoughnessMap:it,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:at,iridescenceThicknessMap:ot,sheen:ge,sheenColorMap:st,sheenRoughnessMap:ct,specularMap:lt,specularColorMap:ut,specularIntensityMap:dt,transmission:_e,transmissionMap:ft,thicknessMap:pt,gradientMap:mt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ht,alphaTest:gt,alphaHash:_t,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:et&&p(i.anisotropyMap.channel),clearcoatMapUv:tt&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:nt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:at&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:st&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ct&&p(i.sheenRoughnessMap.channel),specularMapUv:lt&&p(i.specularMap.channel),specularColorMapUv:ut&&p(i.specularColorMap.channel),specularIntensityMapUv:dt&&p(i.specularIntensityMap.channel),transmissionMapUv:ft&&p(i.transmissionMap.channel),thicknessMapUv:pt&&p(i.thicknessMap.channel),alphaMapUv:ht&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||I),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ht),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:en,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&ga.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&ga.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:L&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(L&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ry[t];n=i_.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new r8(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function c8(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function l8(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u8(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d8(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||l8),r.length>1&&r.sort(t||u8),i.length>1&&i.sort(t||u8)}}}function f8(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new d8,e.set(t,[i])):n>=r.length?(i=new d8,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function p8(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new K};break;case`SpotLight`:n={position:new W,direction:new W,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var m8=0;function h8(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function g8(e){let t=new p8,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new ho,o=new ho;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(h8);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=m8++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _8(e){let t=new g8(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ex(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _8(e),t.set(n,[a])):r>=i.length?(a=new _8(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],ix=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ax=new ho,ox=new W,sx=new W;function cx(e,t,n){let r=new sh,i=new U,a=new U,o=new lo,s=new l_,c=new u_,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new s_({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:tx,fragmentShader:nx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new hd;m.setAttribute(`position`,new gu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new J(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fo(i.x,i.y,{format:dt,type:ge,minFilter:se,magFilter:se,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new sg(i.x,i.y,he),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=st,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F}else l.isPointLight?(d.map=new dv(i.x),d.map.depthTexture=new cg(i.x,me)):(d.map=new fo(i.x,i.y),d.map.depthTexture=new sg(i.x,i.y,me)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=st,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=se,d.map.depthTexture.magFilter=se):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ox.setFromMatrixPosition(l.matrixWorld),e.position.copy(ox),sx.copy(e.position),sx.add(rx[t]),e.up.copy(ix[t]),e.lookAt(sx),e.updateMatrixWorld(),n.makeTranslation(-ox.x,-ox.y,-ox.z),ax.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ax,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new fo(i.x,i.y,{format:dt,type:ge}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function lx(e,t){let n=new function(){let t=!1,n=new lo,r=null,i=new lo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=mi[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ne=new lo().fromArray(te),re=new lo().fromArray(P);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let F={};F[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),F[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),F[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),I(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function I(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:I,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||F[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ux(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):li(`canvas`)}function v(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ii:ga.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ga.getPrimaries(ga.workingColorSpace),r=o.colorSpace===``?null:ga.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=rt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(I(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ct,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=it(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[ne]:e.REPEAT,[re]:e.CLAMP_TO_EDGE,[ie]:e.MIRRORED_REPEAT},P={[F]:e.NEAREST,[ae]:e.NEAREST_MIPMAP_NEAREST,[oe]:e.NEAREST_MIPMAP_LINEAR,[se]:e.LINEAR,[ce]:e.LINEAR_MIPMAP_NEAREST,[le]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&pi(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=F,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ae:F),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,P[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,P[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ga.getPrimaries(ga.workingColorSpace),r=o.colorSpace===``?null:ga.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=rt(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);I(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ct,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=cv(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=cv(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=it(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=it(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,tt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);nt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=tt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(i.maxSamples,e.samples)}function nt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ga.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&nt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),I(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),I(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),I(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&et.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function dx(e,t){return{convert:function(n,r=``){let i,a=ga.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new s_({vertexShader:fx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new gg(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hx=class extends hi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new mx,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new s0;T.viewport=new lo;let E=new s0;E.viewport=new lo;let D=[T,E],O=new h0,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new dc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new dc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new dc,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ct:st,a=_.stencil?tt:me);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fo(d.textureWidth,d.textureHeight,{format:ot,type:ue,depthTexture:new sg(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fo(f.framebufferWidth,f.framebufferHeight,{format:ot,type:ue,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ta*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,P=new lv;P.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new s0,o.layers.enable(n),o.viewport=new lo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new lg,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},gx=new ho,_x=new G;_x.set(-1,0,0,0,1,0,0,0,1);function e5(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_x),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,r_(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function t5(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var n5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),r5=null,i5=class{constructor(e={}){let{canvas:t=function(){let e=li(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ue}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([pt,ft,ut]),g=new Set([ue,me,fe,tt,_e,et]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ni;let j=0,M=0,N=null,ee=-1,te=null,P=new lo,ne=new lo,ie=null,F=new K(0),ae=0,oe=t.width,ce=t.height,I=1,de=null,pe=null,he=new lo(0,0,oe,ce),nt=new lo(0,0,oe,ce),rt=!1,it=new sh,at=new lh,ot=!1,st=!1,ct=new ho,lt=new W,mt=new lo,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function _t(){return N===null?I:1}let L=n;function en(e,n){return t.getContext(e,n)}let tn,nn,R,rn,z,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,er,tr,nr,rr,ir;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sr,!1),t.addEventListener(`webglcontextrestored`,cr,!1),t.addEventListener(`webglcontextcreationerror`,lr,!1),L===null){let t=`webgl2`;if((L=en(t,e))===null)throw en(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ar()}catch(e){throw t.removeEventListener(`webglcontextlost`,sr,!1),t.removeEventListener(`webglcontextrestored`,cr,!1),t.removeEventListener(`webglcontextcreationerror`,lr,!1),V(`WebGLRenderer: `+e.message),e}function ar(){tn=new i2(L),tn.init(),nr=new dx(L,tn),nn=new uy(L,tn,e,nr),R=new lx(L,tn),nn.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),rn=new s2(L),z=new c8,an=new ux(L,tn,R,z,nn,nr,rn),on=new r2(T),sn=new uv(L),rr=new cy(L,sn),cn=new a2(L,sn,rn,rr),ln=new l2(L,cn,sn,rr,rn),_n=new c2(L,nn,an),mn=new dy(z),un=new s8(T,on,tn,nn,rr,mn),dn=new e5(T,z),fn=new f8,pn=new ex(tn),gn=new sy(T,on,R,ln,p,s),hn=new cx(T,ln,nn),ir=new t5(L,rn,nn,R),er=new ly(L,tn,rn),tr=new o2(L,tn,rn),rn.programs=un.programs,T.capabilities=nn,T.extensions=tn,T.properties=z,T.renderLists=fn,T.shadowMap=hn,T.state=R,T.info=rn}m!==1009&&(w=new d2(m,t.width,t.height,o,r,i));let or=new hx(T,L);function sr(e){e.preventDefault(),di(`WebGLRenderer: Context Lost.`),E=!0}function cr(){di(`WebGLRenderer: Context Restored.`),E=!1;let e=rn.autoReset,t=hn.enabled,n=hn.autoUpdate,r=hn.needsUpdate,i=hn.type;ar(),rn.autoReset=e,hn.enabled=t,hn.autoUpdate=n,hn.needsUpdate=r,hn.type=i}function lr(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ur(e){let t=e.target;t.removeEventListener(`dispose`,ur),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){un.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&un.releaseShaderCache(e)})(e),z.remove(e)}(t)}function dr(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ot===!0&&mn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ai(e,t,r),e.side=0,e.needsUpdate=!0,ai(e,t,r),e.side=2):ai(e,t,r)}this.xr=or,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=tn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=tn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&e!==I&&(I=e,this.setSize(oe,ce,!1))},this.getSize=function(e){return e.set(oe,ce)},this.setSize=function(e,n,r=!0){or.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,ce=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*I,ce*I).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,ce=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(P)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),R.viewport(P.copy(he).multiplyScalar(_t()).round())},this.getScissor=function(e){return e.copy(nt)},this.setScissor=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),R.scissor(ne.copy(nt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(e){R.setScissorTest(rt=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(gn.getClearColor())},this.setClearColor=function(){gn.setClearColor(...arguments)},this.getClearAlpha=function(){return gn.getClearAlpha()},this.setClearAlpha=function(){gn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=gn.getClearColor(),r=gn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sr,!1),t.removeEventListener(`webglcontextrestored`,cr,!1),t.removeEventListener(`webglcontextcreationerror`,lr,!1),w!==null&&w.dispose(),gn.dispose(),fn.dispose(),pn.dispose(),an.dispose(),z.dispose(),on.dispose(),ln.dispose(),cn.dispose(),rr.dispose(),ir.dispose(),un.dispose(),or.dispose(),or.removeEventListener(`sessionstart`,pr),or.removeEventListener(`sessionend`,mr),hr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ht);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ht),an.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ga.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=on.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(ot===!0&&(st===!0||e!==te)){let t=e===te&&r.id===ee;mn.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==mn.numPlanes||v.numIntersection!==mn.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ii(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ai(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):ai(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,lt.setFromMatrixPosition(e.matrixWorld)),nn.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,an),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,an),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,an),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,an)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,an))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,an),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,an),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,an));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&_n.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(r5===null&&(r5=new fm(n5,16,16,dt,ge),r5.name=`DFG_LUT`,r5.minFilter=se,r5.magFilter=se,r5.wrapS=re,r5.wrapT=re,r5.generateMipmaps=!1,r5.needsUpdate=!0),r5)),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&dn.refreshFogUniforms(j,a),dn.refreshMaterialUniforms(j,r,I,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}eb.upload(L,oi(v),j,an)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(eb.upload(L,oi(v),j,an),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ir.update(n,w),ir.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=cn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rr.setup(i,r,s,n,c);let h,g=er;if(c!==null&&(h=sn.get(c),(g=tr).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*_t()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*_t()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(tn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?sn.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=pn.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),st=this.localClippingEnabled,(ot=mn.init(this.clippingPlanes,st))===!0&&mn.setGlobalState(this.clippingPlanes,t),D!==null&&hn.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dr(o,n,t,e),r.add(o)}else dr(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}tn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fr=null;function pr(){hr.stop()}function mr(){hr.start()}let hr=new lv;function gr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&mt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=ln.update(e),a=e.material;a.visible&&b.push(e,i,a,n,mt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ln.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),mt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),mt.copy(e.boundingSphere.center)),mt.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,mt.z,s,t)}}else a.visible&&b.push(e,i,a,n,mt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gr(i[e],t,n,r)}function _r(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ot===!0&&mn.setGlobalState(T.clippingPlanes,n),r&&R.viewport(P.copy(r)),i.length>0&&ti(i,t,n),a.length>0&&ti(a,t,n),o.length>0&&ti(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function ei(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=tn.has(`EXT_color_buffer_half_float`)||tn.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new fo(1,1,{generateMipmaps:!0,type:e?ge:ue,minFilter:le,samples:Math.max(4,nn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ga.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||P;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(F),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),gt&&gn.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ot===!0&&mn.setGlobalState(T.clippingPlanes,r),ti(e,n,r),an.updateMultisampleRenderTarget(a),an.updateRenderTargetMipmap(a),tn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ri(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(an.updateMultisampleRenderTarget(a),an.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(F,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ti(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ri(o,t,n,s,l,c)}}function ri(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ii(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ai(e,t,n){t.isScene!==!0&&(t=ht);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=un.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=un.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=on.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ur),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return si(e,s),d}else s.uniforms=un.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=un.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mn.uniform),si(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ii(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function oi(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=eb.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function si(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ui(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=nn.textureFormatReadable(e.format),t.__typeReadable=nn.textureTypeReadable(e.type)),t}hr.setAnimationLoop(function(e){fr&&fr(e)}),typeof self<`u`&&hr.setContext(self),this.setAnimationLoop=function(e){fr=e,or.setAnimationLoop(e),e===null?hr.stop():hr.start()},or.addEventListener(`sessionstart`,pr),or.addEventListener(`sessionend`,mr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=or.enabled===!0&&or.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),or.enabled===!0&&or.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(or.cameraAutoUpdate===!0&&or.updateCamera(t),t=or.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=pn.get(e,C.length),x.init(t),x.state.textureUnits=an.getTextureUnits(),C.push(x),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?at.setFromArrayCamera(t):it.setFromProjectionMatrix(ct,ci,t.reversedDepth),st=this.localClippingEnabled,ot=mn.init(this.clippingPlanes,st),b=fn.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,or.enabled===!0&&or.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gr(e,t,-1/0,T.sortObjects)}gr(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,pe),(gt=or.enabled===!1||or.isPresenting===!1||or.hasDepthSensing()===!1)&&gn.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ot===!0&&mn.beginShadows();let i=x.state.shadowsArray;if(hn.render(i,e,t),ot===!0&&mn.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ei(n,r,e,i[t]);gt&&gn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_r(b,e,n,n.viewport)}}else r.length>0&&ei(n,r,e,t),gt&&gn.render(e),_r(b,e,t)}N!==null&&M===0&&(an.updateMultisampleRenderTarget(N),an.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rr.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],an.setTextureUnits(x.state.textureUnits),ot===!0&&mn.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),P.copy(e.viewport),ne.copy(e.scissor),ie=e.scissorTest,R.viewport(P),R.scissor(ne),R.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)an.setupRenderTarget(e);else if(o.__hasExternalTextures)an.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);an.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&an.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,P.copy(e.viewport),ne.copy(e.scissor),ie=e.scissorTest}else P.copy(he).multiplyScalar(I).round(),ne.copy(nt).multiplyScalar(I).round(),ie=rt;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(P),R.scissor(ne),R.setScissorTest(ie),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=ui(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,nr.convert(c),nr.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=ui(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,nr.convert(u),nr.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;an.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nr.convert(t.format),_=nr.convert(t.type),v;t.isData3DTexture?(an.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(an.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(an.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&an.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?an.setTextureCube(e,0):e.isData3DTexture?an.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?an.setTexture2DArray(e,0):an.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),rr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ga._getDrawingBufferColorSpace(e),t.unpackColorSpace=ga._getUnpackColorSpace()}},a5=class{constructor(e=1337){this.seed=e}hash3D(e,t,n){let r=Math.sin(e*127.1+t*269.5+n*311.7+this.seed*74.7)*43758.5453123;return r-Math.floor(r)}noise2D(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=this.hash3D(n,0,r),l=this.hash3D(n+1,0,r),u=this.hash3D(n,0,r+1),d=this.hash3D(n+1,0,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}fbm2D(e,t,n=3){let r=0,i=.5,a=1,o=0;for(let s=0;s<n;s++)r+=this.noise2D(e*a,t*a)*i,o+=i,i*=.5,a*=2.05;return r/o}noise3D(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=this.hash3D(r,i,a),p=this.hash3D(r+1,i,a),m=this.hash3D(r,i+1,a),h=this.hash3D(r+1,i+1,a),g=this.hash3D(r,i,a+1),_=this.hash3D(r+1,i,a+1),v=this.hash3D(r,i+1,a+1),y=this.hash3D(r+1,i+1,a+1),b=f+(p-f)*l,x=m+(h-m)*l,S=g+(_-g)*l,C=v+(y-v)*l,w=b+(x-b)*u;return w+(S+(C-S)*u-w)*d}getBiome(e,t){let n=this.fbm2D(e*.0045+100,t*.0045-50,2),r=this.fbm2D(e*.0045-200,t*.0045+150,2);return this.fbm2D(e*.0065+410,t*.0065+290,3)>.67?`mountains`:n<.27?r>.48?`taiga`:`snowy`:n>.72?r<.42?`desert`:`savanna`:r>.62?n>.5?`birch`:`forest`:r<.36?`plains`:n<.44?`taiga`:`plains`}getTerrainColumn(e,t){let n=this.getBiome(e,t),r=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},i=this.fbm2D(e*.0055,t*.0055,3),a=this.fbm2D(e*.015,t*.015,3),o=this.noise2D(e*.045,t*.045),s=r(.56,.8,this.fbm2D(e*.0065+410,t*.0065+290,3)),c=s*s*42,l=65+(i-.46)*11+(a-.5)*7+(o-.5)*1.8+c,u=this.fbm2D(e*.0055-80,t*.0055+60,2),d=Math.abs(u-.5),f=!1;if(d<.06){let e=r(.06,0,d),t=56.5+o*1.4;l=l*(1-e)+t*e,d<.032&&(f=!0)}return{height:Math.max(46,Math.min(116,Math.floor(l))),biome:n,isRiver:f,waterLevel:62}}setBlock(e,t,n,r,i){let a=n- -64;t<0||t>=16||a<1||a>=192||r<0||r>=16||(e[t*192*16+a*16+r]=i)}getBlock(e,t,n,r){let i=n- -64;return t<0||t>=16||i<0||i>=192||r<0||r>=16?0:e[t*192*16+i*16+r]}getColumnTopY(e,t,n){for(let r=127;r>-64;r--){let i=this.getBlock(e,t,r,n);if(i!==0&&i!==7)return r}return 62}placeTree(e,t,n,r,i,a){if(i===`taiga`||i===`snowy`){let i=6+Math.floor(a*3);for(let a=1;a<=i;a++)this.setBlock(e,t,n+a,r,16);for(let a=2;a<=i+1;a++){let o=a===i+1?0:a>=i-1?1:a%2==0?2:1;for(let i=-o;i<=o;i++)for(let s=-o;s<=o;s++)Math.abs(i)+Math.abs(s)<=o+ +(o===2)&&this.getBlock(e,t+i,n+a,r+s)===0&&this.setBlock(e,t+i,n+a,r+s,17)}return}if(i===`birch`){let i=a>.55,o=i?7:5;for(let i=1;i<=o;i++)this.setBlock(e,t,n+i,r,18);if(i)for(let i=3;i<=o+1;i++){let a=i===o+1?0:1;for(let o=-a;o<=a;o++)for(let s=-a;s<=a;s++)this.getBlock(e,t+o,n+i,r+s)===0&&this.setBlock(e,t+o,n+i,r+s,19)}else for(let i=-2;i<=2;i++)for(let a=-2;a<=2;a++)for(let s=0;s<=2;s++)Math.abs(i)+Math.abs(a)+s<=3&&this.getBlock(e,t+i,n+o+s,r+a)===0&&this.setBlock(e,t+i,n+o+s,r+a,19);return}if(i===`savanna`){let i=a>.5?1:-1;for(let i=1;i<=3;i++)this.setBlock(e,t,n+i,r,20);this.setBlock(e,t+i,n+4,r,20),this.setBlock(e,t+i,n+5,r,20);let o=t+i;for(let t=-2;t<=2;t++)for(let i=-2;i<=2;i++)Math.abs(t)+Math.abs(i)<=3&&this.getBlock(e,o+t,n+5,r+i)===0&&this.setBlock(e,o+t,n+5,r+i,21),Math.abs(t)<=1&&Math.abs(i)<=1&&this.getBlock(e,o+t,n+5+1,r+i)===0&&this.setBlock(e,o+t,n+5+1,r+i,21);return}let o=4+Math.floor(a*2);for(let i=1;i<=o;i++)this.setBlock(e,t,n+i,r,5);for(let i=-2;i<=2;i++)for(let a=-2;a<=2;a++)for(let s=0;s<=2;s++)Math.abs(i)+Math.abs(a)+s<=3&&this.getBlock(e,t+i,n+o+s,r+a)===0&&this.setBlock(e,t+i,n+o+s,r+a,6)}tryGenerateVillageChunk(e,t,n,r,i){if(i<=63||i>=86||r!==`plains`&&r!==`taiga`&&r!==`savanna`)return!1;let a=Math.floor(t/5),o=Math.floor(n/5);if(this.hash3D(a*13,77,o*29)<.58)return!1;let s=a*5+1,c=o*5+1,l=t-s,u=n-c;if(l<0||l>1||u<0||u>1)return!1;let d=r===`taiga`?{log:16,plank:30,path:34,accent:35}:r===`savanna`?{log:20,plank:32,path:34,accent:26}:{log:5,plank:15,path:24,accent:26},f=i,p=(t,n,r,i,a)=>{for(let o=t;o<=r;o++)for(let t=n;t<=i;t++){for(let n=f-3;n<=f;n++)this.setBlock(e,o,n,t,n===f?a:2);for(let n=f+1;n<=f+9;n++)this.setBlock(e,o,n,t,0)}};for(let t=0;t<16;t++)for(let n=0;n<2;n++){let r=l===0?14+n:n,i=u===0?14+n:n,a=this.getColumnTopY(e,r,t);a>62&&this.setBlock(e,r,a,t,d.path);let o=this.getColumnTopY(e,t,i);o>62&&this.setBlock(e,t,o,i,d.path)}let m=(t,n,r,i)=>{p(t,n,t+r-1,n+i-1,14);for(let a=0;a<r;a++)for(let o=0;o<i;o++){let s=a===0||a===r-1,c=o===0||o===i-1;if(!s&&!c)continue;let l=s&&c;for(let c=1;c<=3;c++){if(o===i-1&&a===Math.floor(r/2)&&(c===1||c===2)){this.setBlock(e,t+a,f+c,n+o,c===1?41:42);continue}if(!l&&c===2&&(s&&o===Math.floor(i/2)||o===0&&a===Math.floor(r/2))){this.setBlock(e,t+a,f+c,n+o,25);continue}let u=l?d.log:c===1?14:d.plank;this.setBlock(e,t+a,f+c,n+o,u)}}let a=Math.ceil(r/2);for(let o=0;o<a;o++){for(let a=-1;a<=i;a++)this.setBlock(e,t+o,f+3+1+o,n+a,d.plank),this.setBlock(e,t+r-1-o,f+3+1+o,n+a,d.plank);for(let a=o+1;a<r-1-o;a++)this.setBlock(e,t+a,f+3+1+o,n,d.plank),this.setBlock(e,t+a,f+3+1+o,n+i-1,d.plank)}this.setBlock(e,t+1,f+1,n+1,12),this.setBlock(e,t+2,f+1,n+1,13),this.setBlock(e,t+r-2,f+1,n+1,36),this.setBlock(e,t+Math.floor(r/2),f+3,n+i,39)};return l===0&&u===0?m(3,3,7,7):l===1&&u===0?(((t,n)=>{p(t,n,10,8,1);for(let r=0;r<=6;r++)for(let i=0;i<=5;i++)r===0||r===6||i===0||i===5?this.setBlock(e,t+r,f,n+i,d.log):r===3?this.setBlock(e,t+r,f,n+i,7):(this.setBlock(e,t+r,f,n+i,27),this.setBlock(e,t+r,f+1,n+i,28));this.setBlock(e,t,f+1,n,d.accent),this.setBlock(e,10,f+1,8,d.accent)})(4,3),this.setBlock(e,3,f+1,11,14),this.setBlock(e,3,f+2,11,14),this.setBlock(e,3,f+3,11,33)):l===0&&u===1?((t,n)=>{p(t,n,8,8,14);for(let r=1;r<=7;r++)for(let i=0;i<=4;i++)for(let a=0;a<=4;a++)(i===0||i===4||a===0||a===4)&&(a===4&&i===2&&(r===1||r===2)?this.setBlock(e,t+i,f+r,n+a,r===1?41:42):(r===3||r===5)&&(i===2||a===2)?this.setBlock(e,t+i,f+r,n+a,25):this.setBlock(e,t+i,f+r,n+a,14));for(let r=0;r<=4;r+=2)this.setBlock(e,t+r,f+8,n,14),this.setBlock(e,t+r,f+8,8,14);for(let r=0;r<=4;r+=2)this.setBlock(e,t,f+8,n+r,14),this.setBlock(e,8,f+8,n+r,14);this.setBlock(e,6,f+3,9,39)})(4,4):m(4,4,7,6),!0}generateChunk(e,t){let n=new Uint8Array(49152),r=Array(256),i=new Int16Array(256);for(let a=0;a<16;a++)for(let o=0;o<16;o++){let s=e*16+a,c=t*16+o,{height:l,biome:u,isRiver:d,waterLevel:f}=this.getTerrainColumn(s,c);r[a*16+o]=u,i[a*16+o]=l;for(let e=0;e<192;e++){let t=e+-64,r=a*192*16+e*16+o;if(t===-64||t<=-60&&this.hash3D(s,t,c)>(t- -64)*.22)n[r]=8;else if(t>l)n[r]=t<=f?7:0;else{if(t>-56&&t<l-2&&!(l<=f&&t>l-5)){let e=this.noise3D(s*.055,t*.075,c*.055),i=this.noise3D(s*.11+50,t*.12,c*.11+50);if(e>.67&&i>.45){n[r]=0;continue}}if(t===l)n[r]=d&&l<=f?this.hash3D(s,t,c)>.45?4:24:u===`desert`?4:u===`snowy`||u===`mountains`&&l>=90?22:u===`mountains`&&l>=79?3:l<=f+1?4:1;else if(t>=l-3)n[r]=u===`desert`?t===l-1?4:23:u===`mountains`&&l>=79?3:2;else{let e=this.hash3D(s,t,c),i=t<=16?.996-Math.max(0,(16-t)/80)*.01:2;n[r]=t<=16&&e>i?11:t<=32&&e>.985?29:(t<=72||t>=80)&&e>.972?10:t>=0&&e>.956?9:3}}}}let a=r[136],o=i[136];if(!this.tryGenerateVillageChunk(n,e,t,a,o)){let i=a===`forest`||a===`birch`||a===`taiga`?5:a===`savanna`?2:a===`plains`?1:a===`snowy`?2:0;for(let a=0;a<i;a++){let i=3+Math.floor(this.hash3D(e*17+a,1,t*31)*10),o=3+Math.floor(this.hash3D(e*43,2,t*19+a)*10),s=r[i*16+o];if(s===`desert`||s===`mountains`)continue;let c=this.getColumnTopY(n,i,o),l=this.getBlock(n,i,c,o);if(l===1||l===22){let r=this.hash3D(e*23+a,7,t*41);this.placeTree(n,i,c,o,s,r)}}}return n}},o5=600,s5=class{constructor(e,t){this.scene=e,this.getBlockAtWorldPos=t,this.isRaining=!1,this.rainIntensity=0,this.timer=240+Math.random()*360,this.dropCount=520,this.radius=17,this.heightSpan=20,this.enabled=!0,this.positions=new Float32Array(this.dropCount*6),this.drops=Array(this.dropCount);for(let e=0;e<this.dropCount;e++)this.drops[e]={rx:(Math.random()-.5)*this.radius*2,ry:Math.random()*this.heightSpan-4,rz:(Math.random()-.5)*this.radius*2,speed:19+Math.random()*7,hidden:!1};let n=new hd;n.setAttribute(`position`,new gu(this.positions,3));let r=new uh({color:0xaad0ff,transparent:!0,opacity:.55,depthWrite:!1});this.rainMesh=new ig(n,r),this.rainMesh.frustumCulled=!1,this.rainMesh.visible=!1,this.scene.add(this.rainMesh)}setWeather(e,t=null){if(e===`rain`){this.isRaining=!0;let e=t===null?180+Math.random()*420:Math.min(o5,Math.max(10,t));this.timer=Math.min(o5,e)}else this.isRaining=!1,this.timer=t===null?300+Math.random()*420:Math.max(10,t)}isUnderRoof(e,t,n){let r=Math.floor(e),i=Math.floor(n),a=Math.max(-63,Math.floor(t)),o=Math.min(128,a+22);for(let e=a;e<o;e+=2){let t=this.getBlockAtWorldPos(r,e,i);if(t>0&&t!==7&&t!==28&&t!==33&&(t<37||t>40)&&t!==43&&t!==44)return!0}return!1}update(e,t){if(!this.enabled)return this.rainIntensity=0,this.rainMesh.visible=!1,0;this.timer-=e,this.timer<=0&&(this.isRaining?this.setWeather(`clear`):this.setWeather(`rain`));let n=+!!this.isRaining;if(this.rainIntensity+=(n-this.rainIntensity)*Math.min(1,e*1.5),this.rainIntensity<.02||!t)return this.rainMesh.visible=!1,this.rainIntensity;this.rainMesh.visible=!0,this.rainMesh.material.opacity=.55*this.rainIntensity;let r=this.rainMesh.geometry.attributes.position,i=r.array;for(let n=0;n<this.dropCount;n++){let r=this.drops[n];r.ry-=r.speed*e,r.ry<-4&&(r.ry=this.heightSpan-4+Math.random()*3,r.rx=(Math.random()-.5)*this.radius*2,r.rz=(Math.random()-.5)*this.radius*2,r.hidden=this.isUnderRoof(t.x+r.rx,t.y+2,t.z+r.rz));let a=n*6;if(r.hidden)i[a]=i[a+1]=i[a+2]=0,i[a+3]=i[a+4]=i[a+5]=0;else{let e=t.x+r.rx,n=t.y+r.ry,o=t.z+r.rz;i[a]=e,i[a+1]=n+.65,i[a+2]=o,i[a+3]=e-.06,i[a+4]=n,i[a+5]=o}}return r.needsUpdate=!0,this.rainIntensity}},c5=class{constructor(e,t={}){this.scene=e,this.cycleDuration=t.cycleDuration??1200,this.timeOfDay=t.startTime??.18,this.orbitRadius=t.orbitRadius??145,this.pivot=new lc,this.scene.add(this.pivot);let n=new ug(18,18,18),r=new q({map:function(){let e=document.createElement(`canvas`);e.width=16,e.height=16;let t=e.getContext(`2d`);t.fillStyle=`#ffdf5e`,t.fillRect(0,0,16,16),t.fillStyle=`#fff59e`,t.fillRect(2,2,12,12),t.fillStyle=`#ffffff`,t.fillRect(4,4,8,8);let n=new og(e);return n.magFilter=F,n.minFilter=F,n.colorSpace=ni,n}(),fog:!1});this.sunMesh=new J(n,r),this.sunMesh.position.set(0,this.orbitRadius,0),this.pivot.add(this.sunMesh);let i=new ug(14,14,14),a=new q({map:function(){let e=document.createElement(`canvas`);e.width=16,e.height=16;let t=e.getContext(`2d`);t.fillStyle=`#cfd9e8`,t.fillRect(0,0,16,16),t.fillStyle=`#edf3ff`,t.fillRect(1,1,14,14),t.fillStyle=`#9aa8bd`,t.fillRect(3,3,4,3),t.fillRect(10,5,3,4),t.fillRect(5,10,4,3),t.fillStyle=`#b4c1d4`,t.fillRect(8,2,2,2),t.fillRect(2,8,2,3);let n=new og(e);return n.magFilter=F,n.minFilter=F,n.colorSpace=ni,n}(),fog:!1});this.moonMesh=new J(i,a),this.moonMesh.position.set(0,-this.orbitRadius,0),this.pivot.add(this.moonMesh),this.ambientLight=new d0(0xffffff,.85),this.scene.add(this.ambientLight),this.sunLight=new u0(0xfff4d6,.9),this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.daySky=new K(8900331),this.sunsetSky=new K(0xe87a4d),this.nightSky=new K(725803),this.waterFog=new K(1789834),this.ambientDay=new K(0xdbeeff),this.ambientNight=new K(2635878),this.sunDayColor=new K(0xfff3cc),this.sunSunsetColor=new K(0xff9457),this.sunNightColor=new K(5994680),this.terrainDay=new K(0xffffff),this.terrainSunset=new K(0xffc9a3),this.terrainNight=new K(3820142),this.rainSky=new K(5924984),this.rainTerrain=new K(0xb0b8c4),this._tmpSky=new K,this._tmpAmb=new K,this._tmpSunCol=new K,this._tmpTerrainTint=new K,this._sunWorldPos=new W}getDaylightFactor(){let e=Math.sin(this.timeOfDay*Math.PI*2);return la.clamp(e*.65+.5,0,1)}getSunsetFactor(){let e=Math.sin(this.timeOfDay*Math.PI*2);return Math.exp(-(((e-.05)/.25)**2))}update(e,t,{fogEnabled:n=!0,renderDistance:r=5,eyesUnderwater:i=!1,rainIntensity:a=0}={}){this.timeOfDay=(this.timeOfDay+e/this.cycleDuration)%1,t&&this.pivot.position.set(t.x,64,t.z);let o=(this.timeOfDay-.25)*Math.PI*2;this.pivot.rotation.z=-o;let s=this.getDaylightFactor(),c=this.getSunsetFactor();return i?(this._tmpSky.copy(this.waterFog),this.scene.background&&this.scene.background.copy(this._tmpSky),this.scene.fog?(this.scene.fog.color.copy(this._tmpSky),this.scene.fog.near=1,this.scene.fog.far=18):this.scene.fog=new _c(this._tmpSky.getHex(),1,18)):(this._tmpSky.copy(this.nightSky).lerp(this.daySky,s),this._tmpSky.lerp(this.sunsetSky,c*.65*(1-a*.8)),a>.01&&this._tmpSky.lerp(this.rainSky,a*.65*(.35+.65*s)),this.scene.background&&this.scene.background.copy(this._tmpSky),n?(this.scene.fog||(this.scene.fog=new _c(this._tmpSky.getHex(),r*8,r*16)),this.scene.fog.color.copy(this._tmpSky),this.scene.fog.near=r*8,this.scene.fog.far=r*16):this.scene.fog=null),this._tmpAmb.copy(this.ambientNight).lerp(this.ambientDay,s),this.ambientLight.color.copy(this._tmpAmb),this.ambientLight.intensity=la.lerp(.32,.95,s),this.sunMesh.getWorldPosition(this._sunWorldPos),this.sunLight.position.copy(this._sunWorldPos),t&&(this.sunLight.target.position.set(t.x,t.y,t.z),this.sunLight.target.updateMatrixWorld()),this._tmpSunCol.copy(this.sunNightColor).lerp(this.sunDayColor,s),this._tmpSunCol.lerp(this.sunSunsetColor,c*.6),this.sunLight.color.copy(this._tmpSunCol),this.sunLight.intensity=la.lerp(.2,1,s),this._tmpTerrainTint.copy(this.terrainNight).lerp(this.terrainDay,s),this._tmpTerrainTint.lerp(this.terrainSunset,c*.28*(1-a)),a>.01&&this._tmpTerrainTint.lerp(this.rainTerrain,a*.35*s),{daylight:s,sunset:c,terrainTint:this._tmpTerrainTint}}},l5=class{constructor(e){this.count=48;let t=new ug(1,3.2,1),n=new q({color:0xffffff,transparent:!0,opacity:.82});this.mesh=new rh(t,n,this.count),this.mesh.frustumCulled=!1,e.add(this.mesh),this.clouds=[],this.dummy=new cc;for(let e=0;e<this.count;e++)this.clouds.push({ox:(Math.random()-.5)*420,oz:(Math.random()-.5)*420,sx:12+Math.floor(Math.random()*20),sz:8+Math.floor(Math.random()*14)})}update(e,t){for(let n=0;n<this.count;n++){let r=this.clouds[n];r.ox+=e*1.4,r.ox>210&&(r.ox-=420);let i=((r.oz-t.z+210)%420+420)%420-210;this.dummy.position.set(t.x+r.ox,126,t.z+i),this.dummy.scale.set(r.sx,1,r.sz),this.dummy.updateMatrix(),this.mesh.setMatrixAt(n,this.dummy.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}},u5=class{constructor(){this.renderDistance=parseInt(localStorage.getItem(`renderDistance`),10)||4,this.resolutionScale=parseFloat(localStorage.getItem(`resolutionScale`))||.85,this.fov=parseInt(localStorage.getItem(`fov`),10)||75,this.fogEnabled=localStorage.getItem(`fogEnabled`)!==`false`,this.aoEnabled=localStorage.getItem(`aoEnabled`)!==`false`,this.fpsCap=localStorage.getItem(`fpsCap`)===null?60:parseInt(localStorage.getItem(`fpsCap`),10),this.mouseSensitivity=parseFloat(localStorage.getItem(`mouseSensitivity`))||1,this.showPerfHud=localStorage.getItem(`showPerfHud`)!==`false`,this.fancyLeaves=localStorage.getItem(`fancyLeaves`)!==`false`,this.cloudsEnabled=localStorage.getItem(`cloudsEnabled`)!==`false`,this.weatherEnabled=localStorage.getItem(`weatherEnabled`)!==`false`,this.chunkUpdatesPerFrame=parseInt(localStorage.getItem(`chunkUpdatesPerFrame`),10)||2,this.maxMobs=localStorage.getItem(`maxMobs`)===null?10:parseInt(localStorage.getItem(`maxMobs`),10),this.renderDistance=Math.max(2,Math.min(12,this.renderDistance)),this.resolutionScale=Math.max(.4,Math.min(1,this.resolutionScale)),this.fov=Math.max(60,Math.min(110,this.fov)),this.chunkUpdatesPerFrame=Math.max(1,Math.min(6,this.chunkUpdatesPerFrame)),this.maxMobs=Math.max(0,Math.min(20,this.maxMobs))}save(){localStorage.setItem(`renderDistance`,this.renderDistance.toString()),localStorage.setItem(`resolutionScale`,this.resolutionScale.toString()),localStorage.setItem(`fov`,this.fov.toString()),localStorage.setItem(`fogEnabled`,this.fogEnabled.toString()),localStorage.setItem(`aoEnabled`,this.aoEnabled.toString()),localStorage.setItem(`fpsCap`,this.fpsCap.toString()),localStorage.setItem(`mouseSensitivity`,this.mouseSensitivity.toString()),localStorage.setItem(`showPerfHud`,this.showPerfHud.toString()),localStorage.setItem(`fancyLeaves`,this.fancyLeaves.toString()),localStorage.setItem(`cloudsEnabled`,this.cloudsEnabled.toString()),localStorage.setItem(`weatherEnabled`,this.weatherEnabled.toString()),localStorage.setItem(`chunkUpdatesPerFrame`,this.chunkUpdatesPerFrame.toString()),localStorage.setItem(`maxMobs`,this.maxMobs.toString())}setRenderDistance(e){this.renderDistance=Math.max(2,Math.min(12,e)),this.save()}setResolutionScale(e){this.resolutionScale=Math.max(.4,Math.min(1,e)),this.save()}setFov(e){this.fov=Math.max(60,Math.min(110,e)),this.save()}setFpsCap(e){this.fpsCap=e,this.save()}setChunkUpdatesPerFrame(e){this.chunkUpdatesPerFrame=Math.max(1,Math.min(6,e)),this.save()}setMaxMobs(e){this.maxMobs=Math.max(0,Math.min(20,e)),this.save()}},d5=12,f5=[{dx:0,dy:1,dz:0,shade:1,c:new Float32Array([0,1,0,1,0,1,0,1,1,1,0,0,1,1,1,1,1,0,1,1,0,1,1,1])},{dx:0,dy:-1,dz:0,shade:.55,c:new Float32Array([0,0,0,.85,0,0,1,0,0,.85,1,0,1,0,1,.85,1,1,0,0,1,.85,0,1])},{dx:1,dy:0,dz:0,shade:.82,c:new Float32Array([1,0,0,.78,1,0,1,1,0,1,1,1,1,1,1,1,0,1,1,0,1,.78,0,0])},{dx:-1,dy:0,dz:0,shade:.82,c:new Float32Array([0,0,1,.78,1,0,0,1,1,1,1,1,0,1,0,1,0,1,0,0,0,.78,0,0])},{dx:0,dy:0,dz:1,shade:.9,c:new Float32Array([1,0,1,.82,1,0,1,1,1,1,1,1,0,1,1,1,0,1,0,0,1,.82,0,0])},{dx:0,dy:0,dz:-1,shade:.9,c:new Float32Array([0,0,0,.82,1,0,0,1,0,1,1,1,1,1,0,1,0,1,1,0,0,.82,0,0])}];function p5(e,t){return e===1?t===0?0:t===1?2:1:e===2?2:e===3?3:e===4?4:e===5?t===0||t===1?6:5:e===6?7:e===7?8:e===8?9:e===9?10:e===10?11:e===11?12:e===13?t===0||t===1?15:t===4?13:14:e===14?16:e===15||e===101?17:e===16?t===0||t===1?6:18:e===17?19:e===18?t===0||t===1?6:20:e===19?21:e===20?t===0||t===1?6:22:e===21?23:e===22?t===0?24:t===1?2:25:e===23?26:e===24?27:e===25?28:e===26?t===0||t===1?41:29:e===27?t===0?30:2:e===28?31:e===29?32:e===30?33:e===31?34:e===32?35:e===33?36:e===34?t===0?37:2:e===35?t===0||t===1?42:38:e===36?t===4?39:40:3}function m5(e){return e===33||e>=37&&e<=40}function h5(e){return e>=41&&e<=44}function g5(e){return e===6||e===17||e===19||e===21}function _5(e,t=!0){return e===0||e===7||e===25||e===28||m5(e)||h5(e)?!0:t&&g5(e)}function e7(e,t){return e===1&&t===0||e===2||e===3||e===4||e===24||e===22&&t===0||e===34&&t===0}function t7(e,t,n,r,i,a,o,s,c,l,u,d){let f=36%c,p=Math.floor(36/c),m=f/c+u,h=(f+1)/c-u,g=1-(p+1)/l+d,_=1-p/l-d,v=.065,y=i+.5,b=a,x=o+.5,S=0,C=0;s===37?(y=i+.14,b=a+.22,S=.24):s===38?(y=i+.86,b=a+.22,S=-.24):s===39?(x=o+.14,b=a+.22,C=.24):s===40&&(x=o+.86,b=a+.22,C=-.24);let w=[y-v,b,x-v],T=[y+v,b,x-v],E=[y+v,b,x+v],D=[y-v,b,x+v],O=[y+S-v,b+.62,x+C-v],k=[y+S+v,b+.62,x+C-v],A=[y+S+v,b+.62,x+C+v],j=[y+S-v,b+.62,x+C+v],M=[[O,j,A,k,m,_-(_-g)*.18,h,_],[D,E,A,j,m,g,h,_],[T,w,O,k,m,g,h,_],[E,T,k,A,m,g,h,_],[w,D,j,O,m,g,h,_]];for(let[i,a,o,s,c,l,u,d]of M){let f=e.length/3;e.push(i[0],i[1],i[2],a[0],a[1],a[2],o[0],o[1],o[2],s[0],s[1],s[2]),t.push(1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15),n.push(c,l,u,l,u,d,c,d),r.push(f,f+1,f+2,f,f+2,f+3)}}function n7(e,t,n,r,i,a,o,s,c,l,u,d){let f=s===42||s===44,p=s===43||s===44,m=f?43:44,h=m%c,g=Math.floor(m/c),_=h/c+u,v=(h+1)/c-u,y=1-(g+1)/l+d,b=1-g/l-d,x=p?i+.1875:i+1,S=a+1,C=p?o:o+1-.1875,w=o+1,T=[[[i,a,w],[x,a,w],[x,S,w],[i,S,w],.92],[[x,a,C],[i,a,C],[i,S,C],[x,S,C],.88],[[x,a,w],[x,a,C],[x,S,C],[x,S,w],.82],[[i,a,C],[i,a,w],[i,S,w],[i,S,C],.82],[[i,S,w],[x,S,w],[x,S,C],[i,S,C],1],[[i,a,C],[x,a,C],[x,a,w],[i,a,w],.65]];for(let[i,a,o,s,c]of T){let l=e.length/3;e.push(i[0],i[1],i[2],a[0],a[1],a[2],o[0],o[1],o[2],s[0],s[1],s[2]),t.push(c,c,c,c,c,c,c,c,c,c,c,c),n.push(_,y,v,y,v,b,_,b),r.push(l,l+1,l+2,l,l+2,l+3)}}var r7=class{constructor(){this.atlas=function(){let e=document.createElement(`canvas`);e.width=128,e.height=96;let t=e.getContext(`2d`),n=(e,t,n)=>{let r=(e%16+16)%16,i=(t%16+16)%16,a=Math.sin(r*127.1+i*311.7+n*74.7)*43758.5453;return a-Math.floor(a)},r=(e,t,r)=>n(e,t,r)*.44+(n(e-1,t,r)+n(e+1,t,r)+n(e,t-1,r)+n(e,t+1,r))*.14,i=(e,t)=>e[Math.max(0,Math.min(e.length-1,Math.floor(t*e.length)))],a=(e,n)=>{let r=e%8*16,i=Math.floor(e/8)*16;for(let e=0;e<16;e++)for(let a=0;a<16;a++){let o=n(a,e);o&&(t.fillStyle=o,t.fillRect(r+a,i+e,1,1))}},o=[`0110111011011101`,`1101110110110110`,`1011011111011101`,`0111101101110111`,`1101110011011100`,`0110111101110111`,`1111011011011011`,`0101110111101101`,`1110111001110110`,`1011011110111011`,`0111101011011101`,`1101110110110111`,`0110111011101100`,`1111011101011110`,`1011101111101011`,`0101110101110110`],s=[`#529e3b`,`#5aa842`,`#62b048`,`#69b84f`,`#5ea645`,`#559c3e`],c=[`#7c583b`,`#835e40`,`#8b6546`,`#926b4b`,`#866142`,`#7a5639`],l=[`#787878`,`#7e7e7e`,`#848484`,`#8b8b8b`,`#818181`,`#7a7a7a`],u=[`#d4c89b`,`#dcd0a4`,`#e3d8ad`,`#eae0b8`,`#e0d4a8`,`#d8cc9f`],d=(e,t,n,o)=>{a(e,(e,a)=>a%4==0||e===(Math.floor(a/4)%2==0?7:13)?n:i(t,r(e,Math.floor(a/2),o)))};a(0,(e,t)=>i(s,r(e,t,1))),a(1,(e,t)=>{let n=3+Math.floor(r(e,0,2)*3);return t<n?i(s,r(e,t,3)):t===n?`#4b8a36`:i(c,r(e,t,4))}),a(2,(e,t)=>i(c,r(e,t,4))),a(3,(e,t)=>{let n=r(Math.floor(e*.7),t,5)*.7+r(e,t,51)*.3;return i(l,n)}),a(4,(e,t)=>i(u,r(e,t,6)));let f=[`#5c4228`,`#664a2e`,`#6f5133`,`#755637`,`#63472c`];a(5,(e,t)=>i(f,r(e,Math.floor(t/2),7))),a(6,(e,t)=>{let n=e-7.5,r=t-7.5,i=Math.floor(Math.sqrt(n*n+r*r));return i>=6?`#5c4228`:i%2==0?`#bd9868`:`#a88354`}),a(7,(e,t)=>o[t][e]===`0`?null:i([`#29691f`,`#357d29`,`#419133`,`#4da13d`],r(e,t,8))),a(8,(e,t)=>{let n=Math.sin(e*.4+t*.4)*.25+r(e,t,9)*.75;return i([`#2b72cc`,`#3480db`,`#3e8ee6`,`#4a9aed`],n)}),a(9,(e,t)=>i([`#262626`,`#333333`,`#404040`,`#4f4f4f`,`#2d2d2d`],r(e,t,10))),a(10,(e,t)=>n(Math.floor(e/2),Math.floor(t/2),11)>.76?`#262626`:i(l,r(e,t,5))),a(11,(e,t)=>n(Math.floor(e/2),Math.floor(t/2),12)>.78?`#d4b296`:i(l,r(e,t,5))),a(12,(e,t)=>n(Math.floor(e/2),Math.floor(t/2),13)>.83?`#5ce1eb`:i(l,r(e,t,5))),a(13,(e,t)=>e===0||e===15||t===0||t===15?`#5c5c5c`:t>=3&&t<=6&&e>=3&&e<=12?t===3||e===3||e===12?`#262626`:`#141414`:t>=10&&t<=13&&e>=3&&e<=12?t===13&&e>=4&&e<=11?(e+t)%2==0?`#e65c00`:`#ff9933`:t===12&&e>=5&&e<=10?`#b33c00`:`#1c1c1c`:i(l,r(e,t,14))),a(14,(e,t)=>t===0||t===15||t===7?`#5c5c5c`:(e+(t>7?4:0))%8==0?`#636363`:i(l,r(e,t,15))),a(15,(e,t)=>e===0||e===15||t===0||t===15?`#5c5c5c`:e===1||e===14||t===1||t===14?`#919191`:i(l,r(e,t,16))),a(16,(e,t)=>(e+(Math.floor(t/4)%2==0?0:2))%4==0||t%4==0?`#5e5e5e`:i([`#757575`,`#808080`,`#8c8c8c`,`#949494`,`#858585`],r(e,t,18))),d(17,[`#ba9159`,`#c29961`,`#c9a169`,`#b58c55`],`#916e3e`,19),a(18,(e,t)=>i([`#382617`,`#422d1c`,`#4a3320`,`#3d2a1a`],r(e,Math.floor(t/2),20))),a(19,(e,t)=>o[t][e]===`0`?null:i([`#22452f`,`#2b543a`,`#346345`,`#274d35`],r(e,t,21))),a(20,(e,t)=>n(Math.floor(e/3),t,22)>.87?`#3b3a36`:i([`#e6e2d8`,`#ece9e0`,`#f2efe8`,`#e0dcd2`],r(e,t,23))),a(21,(e,t)=>o[t][e]===`0`?null:i([`#4e9438`,`#5ba343`,`#68b04f`,`#549c3e`],r(e,t,24))),a(22,(e,t)=>i([`#635f57`,`#6e6a61`,`#78746a`,`#69655c`],r(e,Math.floor(t/2),25))),a(23,(e,t)=>o[t][e]===`0`?null:i([`#5e7528`,`#6b852f`,`#789437`,`#657d2c`],r(e,t,26))),a(24,(e,t)=>i([`#eaf3f5`,`#f0f7f9`,`#f6fbfc`,`#ffffff`],r(e,t,27))),a(25,(e,t)=>t<3+Math.floor(r(e,0,28)*3)?i([`#ebf4f7`,`#f5fafc`,`#ffffff`],r(e,t,29)):i(c,r(e,t,4))),a(26,(e,t)=>t===4||t===11?`#c9ba89`:i(u,r(e,t,30))),a(27,(e,t)=>i([`#75726e`,`#7f7c78`,`#8a8783`,`#94908c`,`#827e7a`],r(e,t,31))),a(28,(e,t)=>e===0||e===15||t===0||t===15?`#b5dce8`:e===3&&t===3||e===4&&t===2||e===11&&t===12||e===12&&t===11?`#ffffff`:null),a(29,(e,t)=>t===4||t===11?`#b53838`:i([`#c4aa3f`,`#cfb548`,`#d9bf52`,`#ccb144`],r(e,Math.floor(t/2),32))),a(30,(e,t)=>t%3==0?`#472f1c`:i([`#593c25`,`#63442b`,`#5e4028`],r(e,t,33))),a(31,(e,t)=>e%3==1&&t>=2?t<6?`#e8cc54`:t<11?`#cfaf3e`:`#83a33c`:e%3==2&&t>=4&&t<=13?`#d9bb45`:null),a(32,(e,t)=>n(Math.floor(e/2),Math.floor(t/2),34)>.79?`#f5d74c`:i(l,r(e,t,5))),d(33,[`#6e4f32`,`#785738`,`#805e3e`,`#694b2f`],`#4f3721`,35),d(34,[`#cfc091`,`#d9ca9c`,`#e0d2a6`,`#c9ba8b`],`#ab9b6e`,36),d(35,[`#b36234`,`#bd6a3b`,`#c77242`,`#ab5d30`],`#874722`,37),a(36,(e,t)=>t<3?`#ffff99`:t<5?`#ffaa22`:t===5?`#cc5500`:i([`#78522d`,`#875d34`,`#6e4a28`],r(e,t,38))),a(37,(e,t)=>i([`#a38e55`,`#ad975c`,`#b59f64`,`#a89358`],r(e,t,38))),a(38,(e,t)=>e%4==0?`#b3611b`:i([`#cf7323`,`#d97c29`,`#e08431`,`#d47826`],r(e,t,39))),a(39,(e,t)=>e===0||e===15||t===0||t===15?`#4a3118`:t===5?`#362310`:e>=7&&e<=8&&t>=4&&t<=7?`#dcdcdc`:i([`#a67238`,`#b07b40`,`#ba8347`],r(e,Math.floor(t/2),40))),a(40,(e,t)=>e===0||e===15||t===0||t===15?`#4a3118`:t===5?`#362310`:i([`#a67238`,`#b07b40`,`#ba8347`],r(e,Math.floor(t/2),41))),a(41,(e,t)=>i([`#c4aa3f`,`#cfb548`,`#d9bf52`,`#ccb144`],r(e,t,42))),a(42,(e,t)=>e>=7&&e<=8&&t>=7&&t<=8?`#54782d`:i([`#cf7323`,`#d97c29`,`#d47826`],r(e,t,43))),a(43,(e,t)=>e===0&&(t===4||t===5||t===12||t===13)?`#6e7378`:(e>=3&&e<=6||e>=9&&e<=12)&&(t>=3&&t<=6||t>=9&&t<=12)?null:e===0||e===15||t===0?`#6e4e27`:(e===2||e===7||e===8||e===13)&&t>=2&&t<=13?`#805b2e`:i([`#9c723e`,`#a87c45`,`#b5884e`,`#8f6736`],r(e,t,44))),a(44,(e,t)=>e===0&&(t===3||t===4||t===11||t===12)?`#6e7378`:e>=11&&e<=13&&t>=2&&t<=3?`#757a80`:e===11&&t===4?`#595d61`:e===0||e===15||t===15?`#6e4e27`:(e>=3&&e<=6||e>=9&&e<=12)&&(t>=2&&t<=6||t>=9&&t<=13)?i([`#855e30`,`#8f6736`,`#7a552a`],r(e,t,45)):i([`#9c723e`,`#a87c45`,`#b5884e`,`#8f6736`],r(e,t,46)));let p=new og(e);return p.magFilter=F,p.minFilter=F,p.colorSpace=ni,{texture:p,cols:8,rows:6}}(),this.opaqueMaterial=new q({map:this.atlas.texture,vertexColors:!0,alphaTest:.5}),this.waterMaterial=new q({map:this.atlas.texture,vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1}),this.applyCraftingTableTexture(),this.tableTopMaterial=new q({map:this.craftingTableTopTex,vertexColors:!0}),this.tableSideMaterial=new q({map:this.craftingTableSideTex,vertexColors:!0})}applyCraftingTableTexture(){let e=e=>{let t=document.createElement(`canvas`);t.width=16,t.height=16;let n=t.getContext(`2d`);return n.fillStyle=`#b87d3b`,n.fillRect(0,0,16,16),n.fillStyle=`#9c6428`,n.fillRect(0,5,16,1),n.fillRect(0,11,16,1),n.fillStyle=`#cf924c`,n.fillRect(0,1,16,1),n.fillRect(0,7,16,1),n.fillRect(0,13,16,1),n.strokeStyle=`#5c3814`,n.lineWidth=1,n.strokeRect(.5,.5,15,15),e?(n.beginPath(),n.moveTo(5.5,2),n.lineTo(5.5,14),n.moveTo(10.5,2),n.lineTo(10.5,14),n.moveTo(2,5.5),n.lineTo(14,5.5),n.moveTo(2,10.5),n.lineTo(14,10.5),n.stroke()):(n.fillStyle=`#7d4e1d`,n.fillRect(4,4,8,8),n.strokeRect(4.5,4.5,7,7)),t},t=new og(e(!0));t.magFilter=F,t.minFilter=F;let n=new og(e(!1));n.magFilter=F,n.minFilter=F,this.craftingTableTopTex=t,this.craftingTableSideTex=n}generateGeometries(e,t,n,r,i=!0,a=!0,o=!0,s=null){let c=[],l=[],u=[],d=[],f=[],p=[],m=[],h=[],g=[],_=[],v=[],y=[],b=[],x=[],S=[],C=[],w=this.atlas.cols,T=this.atlas.rows,E=1/w,D=1/T,O=.0015,k=.006,A=3072,j=t*16,M=n*16,N=s?.nxNeg||null,ee=s?.nxPos||null,te=s?.nzNeg||null,P=s?.nzPos||null;for(let t=0;t<16;t++){let n=t*A,s=j+t;for(let ne=0;ne<192;ne++){let re=n+ne*16;for(let n=0;n<16;n++){let ie=e[re+n];if(ie===0)continue;if(m5(ie)){t7(c,l,u,d,t,ne,n,ie,w,T,O,k);continue}if(h5(ie)){n7(c,l,u,d,t,ne,n,ie,w,T,O,k);continue}let F=ie===7,ae=ie===d5,oe=!o&&g5(ie),se=M+n;for(let T=0;T<6;T++){let re=f5[T],ce=t+re.dx,le=ne+re.dy,ue=n+re.dz;if(le<0)continue;let I=0,de,fe,pe,me,he,ge,_e,et;if(le>=192?I=0:ce>=0&&ce<16&&ue>=0&&ue<16?I=e[ce*A+le*16+ue]:a&&(ce<0?I=N?N[15*A+le*16+ue]:1:ce>=16?I=ee?ee[le*16+ue]:1:ue<0?I=te?te[ce*A+le*16+15]:1:ue>=16?I=P?P[ce*A+le*16]:1:r&&(I=r(j+ce,le+-64,M+ue))),F){if(I!==0)continue}else if(oe){if(g5(I)||!_5(I,!1))continue}else if(!_5(I,o))continue;if(ae){let e=T===0;de=e?g:b,fe=e?_:x,pe=e?v:S,me=e?y:C,he=0,ge=1,_e=0,et=1}else{de=F?f:c,fe=F?p:l,pe=F?m:u,me=F?h:d;let e=p5(ie,T),t=e%w,n=(e-t)*E;he=t*E+O,ge=(t+1)*E-O,_e=1-(n+1)*D+k,et=1-n*D-k}let tt=de.length/3,nt=re.c,rt=re.shade,it=0;!ae&&!F&&e7(ie,T)&&(it=(s*73856093^ne*19349663^se*83492791)&3);for(let e=0;e<4;e++){let r=e*6,a=ne+nt[r+1];F&&nt[r+1]===1&&(a-=.12),de.push(t+nt[r],a,n+nt[r+2]);let o=rt*(i&&!F?nt[r+3]:1);if(fe.push(o,o,o),it===0)pe.push(nt[r+4]===0?he:ge,nt[r+5]===0?_e:et);else{let t=e+it&3;t===0?pe.push(he,_e):t===1?pe.push(ge,_e):t===2?pe.push(ge,et):pe.push(he,et)}}me.push(tt,tt+1,tt+2,tt,tt+2,tt+3)}}}}let ne=(e,t,n,r)=>{let i=new hd;return r.length===0||(i.setAttribute(`position`,new td(e,3)),i.setAttribute(`color`,new td(t,3)),i.setAttribute(`uv`,new td(n,2)),i.setIndex(r),i.computeBoundingSphere()),i};return{opaqueGeo:ne(c,l,u,d),waterGeo:ne(f,p,m,h),tableTopGeo:ne(g,_,v,y),tableSideGeo:ne(b,x,S,C),hasWater:h.length>0,hasTableTop:y.length>0,hasTableSide:C.length>0}}},i7=class{constructor(e,t,n,r){this.camera=e,this.domElement=t,this.config=n,this.getBlockAtWorldPos=r,this.position=new W(8,36,8),this.velocity=new W(0,0,0),this.yaw=0,this.pitch=0,this.keys={},this.gamemode=`survival`,this.flyMode=!1,this.lastSpaceTime=0,this.grounded=!1,this.inWater=!1,this.eyesUnderwater=!1,this.menuOpen=!1,this.fallDistance=0,this.onFallDamage=null,this.canSprint=!0,this.isSprinting=!1,this.setupEventListeners()}setupEventListeners(){this.domElement.addEventListener(`click`,()=>{!document.pointerLockElement&&!this.menuOpen&&this.domElement.requestPointerLock()}),document.addEventListener(`mousemove`,e=>{if(document.pointerLockElement!==this.domElement)return;let t=this.config.mouseSensitivity||1;this.yaw-=e.movementX*.002*t,this.pitch-=e.movementY*.002*t,this.pitch=Math.max(-Math.PI/2+.01,Math.min(Math.PI/2-.01,this.pitch)),this.camera.rotation.order=`YXZ`,this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch}),window.addEventListener(`keydown`,e=>{if(!this.menuOpen&&(this.keys[e.code]=!0,e.code===`Space`&&!e.repeat&&this.gamemode===`creative`)){let e=performance.now();e-this.lastSpaceTime<280?(this.flyMode=!this.flyMode,this.velocity.y=0,this.fallDistance=0,this.lastSpaceTime=0):this.lastSpaceTime=e}}),window.addEventListener(`keyup`,e=>{this.keys[e.code]=!1})}overlapsBlock(e,t,n){return this.position.x+.3>e&&this.position.x-.3<e+1&&this.position.y+1.7>t&&this.position.y<t+1&&this.position.z+.3>n&&this.position.z-.3<n+1}update(e){let t=this.getBlockAtWorldPos(Math.floor(this.position.x),Math.floor(this.position.y+.15),Math.floor(this.position.z)),n=this.getBlockAtWorldPos(Math.floor(this.position.x),Math.floor(this.position.y+.85),Math.floor(this.position.z)),r=this.getBlockAtWorldPos(Math.floor(this.position.x),Math.floor(this.position.y+1.55),Math.floor(this.position.z));this.inWater=t===7||n===7,this.eyesUnderwater=r===7,(this.flyMode||this.inWater||this.gamemode!==`survival`)&&(this.fallDistance=0);let i=!!(this.keys.ShiftLeft&&this.keys.KeyW&&this.canSprint&&!this.flyMode&&!this.inWater);this.isSprinting=i;let a=i?1.55:1,o=(this.flyMode?15:this.inWater?4.2:5.6)*a,s=0,c=0;this.keys.KeyW&&(s+=1),this.keys.KeyS&&--s,this.keys.KeyD&&(c+=1),this.keys.KeyA&&--c,s!==0&&c!==0&&(s*=.7071,c*=.7071);let l=Math.sin(this.yaw),u=Math.cos(this.yaw),d=(-l*s+u*c)*o,f=(-u*s-l*c)*o,p=this.flyMode?8:this.inWater?6:this.grounded?14:2.5,m=1-Math.exp(-p*e);if(this.velocity.x+=(d-this.velocity.x)*m,this.velocity.z+=(f-this.velocity.z)*m,this.flyMode){let t=0;this.keys.Space?t=o:this.keys.ShiftLeft&&(t=-o),this.velocity.y+=(t-this.velocity.y)*m,this.position.x+=this.velocity.x*e,this.position.y+=this.velocity.y*e,this.position.z+=this.velocity.z*e}else if(this.inWater)this.velocity.y-=5*e,this.keys.Space&&(this.velocity.y=Math.min(this.velocity.y+24*e,6.2)),this.velocity.y*=Math.exp(-2.2*e),this.moveAndCollide(e,!0);else{let t=this.position.y;this.velocity.y-=24*e,this.keys.Space&&this.grounded&&(this.velocity.y=8.4,this.grounded=!1),this.moveAndCollide(e,!1),!this.grounded&&this.position.y<t&&(this.fallDistance+=t-this.position.y)}this.camera.position.set(this.position.x,this.position.y+1.55,this.position.z),this.camera.rotation.order=`YXZ`,this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch}moveAndCollide(e,t){if(this.collides()){this.position.y+=6*e;return}let n=!1;if(this.position.x+=this.velocity.x*e,this.collides()&&(this.position.x-=this.velocity.x*e,this.velocity.x=0,n=!0),this.grounded=!1,this.position.y+=this.velocity.y*e,this.collides()){if(this.velocity.y<0){if(this.grounded=!0,this.gamemode===`survival`&&this.fallDistance>3.2){let e=Math.floor(this.fallDistance-3);e>0&&this.onFallDamage?.(e)}this.fallDistance=0}this.position.y-=this.velocity.y*e,this.velocity.y=0}this.position.z+=this.velocity.z*e,this.collides()&&(this.position.z-=this.velocity.z*e,this.velocity.z=0,n=!0),t&&n&&this.keys.Space&&(this.velocity.y=7.4)}collides(){if(this.gamemode===`spectator`)return!1;let e=Math.floor(this.position.x-.3),t=Math.floor(this.position.x+.3),n=Math.floor(this.position.y),r=Math.floor(this.position.y+1.7),i=Math.floor(this.position.z-.3),a=Math.floor(this.position.z+.3);for(let o=e;o<=t;o++)for(let e=n;e<=r;e++)for(let t=i;t<=a;t++){let n=this.getBlockAtWorldPos(o,e,t);if(n>0&&n!==7&&n!==28&&n!==33&&(n<37||n>40)&&n!==43&&n!==44)return!0}return!1}};function a7(e,t){let n=document.getElementById(`mcHearts`),r=document.getElementById(`mcHunger`);if(n){let t=``;for(let n=0;n<10;n++){let r=e-n*2,i=r<=0?`#2b1212`:`#e61919`,a=r>=2?`#e61919`:`#2b1212`,o=r<=0?`none`:`#ff8a8a`;t+=`<svg width="16" height="16" viewBox="0 0 9 9" shape-rendering="crispEdges" style="display:inline-block"><path d="M1 1h2v1h1v1h1V2h1V1h2v1h1v3H8v1H7v1H6v1H5v1H4V8H3V7H2V6H1V5H0V2h1V1z" fill="#000"/><path d="M1 2h2v1h1v1h1v4H4V7H3V6H2V5H1V2z" fill="`+i+`"/><path d="M6 2h2v3H7v1H6v1H5V4h1V3h0V2z" fill="`+a+`"/><rect x="2" y="2" width="1" height="1" fill="`+o+`"/></svg>`}n.innerHTML=t}if(r){let e=``;for(let n=0;n<10;n++){let r=t-(9-n)*2,i=r<=0?`#2b1d12`:`#c96f28`,a=r<=0?`#2b1d12`:`#e89348`;e+=`<svg width="16" height="16" viewBox="0 0 9 9" shape-rendering="crispEdges" style="display:inline-block"><path d="M4 0h3v1h1v1h1v3H8v1H7v1H5V6H4v1H3v1H1V7H0V5h1V4h1V3h1V1h1V0z" fill="#000"/><path d="M4 1h3v1h1v3H7v1H5V5H4V4H3V2h1V1z" fill="`+i+`"/><rect x="5" y="2" width="2" height="2" fill="`+a+`"/><rect x="1" y="6" width="2" height="1" fill="#e8e0d5"/><rect x="2" y="5" width="1" height="1" fill="#e8e0d5"/></svg>`}r.innerHTML=e}}function o7(){return{id:0,name:`Empty`,color:`transparent`,count:0}}var s7=class{constructor(e,t){this.health=20,this.hunger=20,this.saturation=5,this.exhaustion=0,this.regenTimer=0,this.starveTimer=0,this.config=e,this.callbacks=t,this.selectedSlot=0,this.xpProgress=.35,this.xpLevel=1,a7(this.health,this.hunger),this.hotbar=Array.from({length:9},()=>o7()),this.inventory=Array.from({length:27},()=>o7()),this.armor=Array.from({length:4},()=>o7()),this.optionsModal=document.getElementById(`optionsModal`),this.perfHudEl=document.getElementById(`perfHud`),this.syncInitialControls(),this.renderHotbar(),this.setupEventListeners()}getArmorDefense(){let e=0;for(let t of this.armor)t&&t.id>0&&t.count>0&&(e+=a[t.id]?.defense||0);return Math.min(20,e)}addExhaustion(e){if(e<=0)return;this.exhaustion+=e;let t=!1;for(;this.exhaustion>=4;)this.exhaustion-=4,this.saturation>0?this.saturation=Math.max(0,this.saturation-1):this.hunger>0&&(this.hunger=Math.max(0,this.hunger-1),t=!0);t&&a7(this.health,this.hunger)}damage(e,t=!1){if(e<=0){a7(this.health,this.hunger);return}let n=t?0:this.getArmorDefense(),r=Math.max(1,Math.round(e*(1-n*.03)));this.health=Math.max(0,this.health-r),t||this.addExhaustion(r*1.2),a7(this.health,this.hunger),this.health===0&&this.callbacks.onPlayerDeath?.()}eat(e,t=0){if(this.hunger>=20&&this.health>=20)return!1;this.hunger=Math.min(20,this.hunger+e);let n=t||e*.6;return this.saturation=Math.min(this.hunger,this.saturation+n),a7(this.health,this.hunger),!0}updateSurvival(e,t,n,r){r===`survival`&&(t&&n>0&&this.addExhaustion(n*.14),this.hunger>=18&&this.health<20&&this.health>0?(this.regenTimer+=e,this.regenTimer>=3.5&&(this.regenTimer=0,this.health=Math.min(20,this.health+1),this.addExhaustion(3),a7(this.health,this.hunger))):this.regenTimer=0,this.hunger===0&&this.health>1?(this.starveTimer+=e,this.starveTimer>=4&&(this.starveTimer=0,this.damage(1,!0))):this.starveTimer=0)}healAll(){this.health=20,this.hunger=20,this.saturation=5,this.exhaustion=0,a7(this.health,this.hunger)}setPerfHudVisible(e){this.config.showPerfHud=!!e,this.config.save(),this.perfHudEl&&this.perfHudEl.classList.toggle(`hidden`,!this.config.showPerfHud);let t=document.getElementById(`perfHudToggle`);t&&(t.classList.toggle(`active`,this.config.showPerfHud),t.textContent=`Perf HUD [F3]: ${this.config.showPerfHud?`ON`:`OFF`}`)}syncInitialControls(){let e=this.config.mouseSensitivity||1;document.getElementById(`renderDistanceSlider`).value=this.config.renderDistance,document.getElementById(`renderDistanceValue`).textContent=this.config.renderDistance,document.getElementById(`resolutionScaleSlider`).value=this.config.resolutionScale,document.getElementById(`resolutionScaleValue`).textContent=this.config.resolutionScale,document.getElementById(`chunkUpdatesSlider`).value=this.config.chunkUpdatesPerFrame,document.getElementById(`chunkUpdatesValue`).textContent=this.config.chunkUpdatesPerFrame,document.getElementById(`maxMobsSlider`).value=this.config.maxMobs,document.getElementById(`maxMobsValue`).textContent=this.config.maxMobs,document.getElementById(`fovSlider`).value=this.config.fov,document.getElementById(`fovValue`).textContent=this.config.fov,document.getElementById(`sensitivitySlider`).value=e,document.getElementById(`sensitivityValue`).textContent=e,document.getElementById(`fpsCapSelect`).value=this.config.fpsCap,this.perfHudEl&&this.perfHudEl.classList.toggle(`hidden`,!this.config.showPerfHud);let t=(e,t,n)=>{let r=document.getElementById(e);r&&(r.classList.toggle(`active`,t),r.textContent=n)};t(`perfHudToggle`,this.config.showPerfHud,`Perf HUD [F3]: ${this.config.showPerfHud?`ON`:`OFF`}`),t(`leavesToggle`,this.config.fancyLeaves,`Leaves: ${this.config.fancyLeaves?`Fancy`:`Fast`}`),t(`cloudsToggle`,this.config.cloudsEnabled,`Clouds: ${this.config.cloudsEnabled?`ON`:`OFF`}`),t(`weatherToggle`,this.config.weatherEnabled,`Rain FX: ${this.config.weatherEnabled?`ON`:`OFF`}`),t(`fogToggle`,this.config.fogEnabled,`Fog: ${this.config.fogEnabled?`ON`:`OFF`}`),t(`aoToggle`,this.config.aoEnabled,`Smooth AO: ${this.config.aoEnabled?`ON`:`OFF`}`)}renderHotbar(){let e=document.getElementById(`mcHotbar`);e.innerHTML=``,this.hotbar.forEach((t,n)=>{let r=document.createElement(`div`);if(r.className=`mc-slot ${n===this.selectedSlot?`selected`:``}`,t.id>0&&t.count>0){let e=document.createElement(`img`);if(e.className=`mc-item-img`,e.src=i(t.id),e.alt=t.name||``,e.draggable=!1,r.appendChild(e),t.count>1){let e=document.createElement(`span`);e.className=`mc-slot-count`,e.textContent=t.count,r.appendChild(e)}}r.addEventListener(`click`,()=>{this.selectedSlot=n,this.renderHotbar()}),r.style.pointerEvents=`auto`,e.appendChild(r)});let t=this.hotbar[this.selectedSlot];document.getElementById(`mcItemLabel`).textContent=t&&t.count>0?t.name:``}getSelectedBlockId(){let e=this.hotbar[this.selectedSlot];return e&&e.count>0?e.id:0}addXp(e){if(!(e<=0)){for(this.xpProgress+=e;this.xpProgress>=1;)--this.xpProgress,this.xpLevel++,document.getElementById(`mcXpLevel`).textContent=this.xpLevel;document.getElementById(`mcXpFill`).style.width=`${Math.round(this.xpProgress*100)}%`}}addBlockToInventory(e,t=1){let n=a[e]||{name:`Block`,color:`#888`},r=t,i=[...this.hotbar,...this.inventory];for(let t of i){if(r<=0)break;if(t.id===e&&t.count<64){let e=Math.min(64-t.count,r);t.count+=e,t.name=n.name,t.color=n.color,r-=e}}for(let t of i){if(r<=0)break;if(t.id===0||t.count===0){let i=Math.min(64,r);t.id=e,t.name=n.name,t.color=n.color,t.count=i,r-=i}}return this.renderHotbar(),t-r}clearAllSlots(){for(let e=0;e<this.hotbar.length;e++)this.hotbar[e]=o7();for(let e=0;e<this.inventory.length;e++)this.inventory[e]=o7();this.renderHotbar()}consumeSelectedBlock(){let e=this.hotbar[this.selectedSlot];e&&e.count>0&&(e.count--,e.count===0&&(e.id=0),this.renderHotbar())}setupEventListeners(){document.addEventListener(`keydown`,e=>{e.target.tagName!==`INPUT`&&e.target.tagName!==`SELECT`&&(e.code===`F3`?(e.preventDefault(),this.setPerfHudVisible(!this.config.showPerfHud)):((e.key===`o`||e.key===`O`||e.key===`Escape`)&&(e.preventDefault(),this.toggleOptionsModal()),e.code>=`Digit1`&&e.code<=`Digit9`&&(this.selectedSlot=parseInt(e.code.replace(`Digit`,``),10)-1,this.renderHotbar())))}),window.addEventListener(`wheel`,e=>{this.optionsModal.classList.contains(`visible`)||(this.selectedSlot=(this.selectedSlot+(e.deltaY>0?1:-1)+9)%9,this.renderHotbar())});let e=(e,t,n)=>{let r=document.getElementById(e),i=document.getElementById(t);r&&i&&r.addEventListener(`input`,()=>{let e=parseFloat(r.value);i.textContent=e,n&&n(e)})};e(`renderDistanceSlider`,`renderDistanceValue`,this.callbacks.onRenderDistanceChange),e(`resolutionScaleSlider`,`resolutionScaleValue`,this.callbacks.onResolutionScaleChange),e(`chunkUpdatesSlider`,`chunkUpdatesValue`,e=>this.callbacks.onChunkUpdatesChange?.(Math.round(e))),e(`maxMobsSlider`,`maxMobsValue`,e=>this.callbacks.onMaxMobsChange?.(Math.round(e))),e(`fovSlider`,`fovValue`,this.callbacks.onFovChange),e(`sensitivitySlider`,`sensitivityValue`,e=>{this.config.mouseSensitivity=e,localStorage.setItem(`mouseSensitivity`,e.toString())}),document.getElementById(`fpsCapSelect`).addEventListener(`change`,e=>{this.callbacks.onFpsCapChange?.(parseInt(e.target.value,10))});let t=(e,t,n)=>{let r=document.getElementById(e);r&&r.addEventListener(`click`,()=>{let e=!r.classList.contains(`active`);r.classList.toggle(`active`,e),r.textContent=t(e),n?.(e)})};t(`perfHudToggle`,e=>`Perf HUD [F3]: ${e?`ON`:`OFF`}`,e=>this.setPerfHudVisible(e)),t(`leavesToggle`,e=>`Leaves: ${e?`Fancy`:`Fast`}`,this.callbacks.onFancyLeavesToggle),t(`cloudsToggle`,e=>`Clouds: ${e?`ON`:`OFF`}`,this.callbacks.onCloudsToggle),t(`weatherToggle`,e=>`Rain FX: ${e?`ON`:`OFF`}`,this.callbacks.onWeatherToggle),t(`fogToggle`,e=>`Fog: ${e?`ON`:`OFF`}`,this.callbacks.onFogToggle),t(`aoToggle`,e=>`Smooth AO: ${e?`ON`:`OFF`}`,this.callbacks.onAoToggle),document.getElementById(`resumeButton`).addEventListener(`click`,()=>this.closeOptionsModal())}toggleOptionsModal(){this.optionsModal.classList.contains(`visible`)?this.closeOptionsModal():this.openOptionsModal()}openOptionsModal(){this.optionsModal.classList.add(`visible`),document.pointerLockElement&&document.exitPointerLock(),this.callbacks.onMenuStateChange?.(!0)}closeOptionsModal(){this.optionsModal.classList.remove(`visible`),this.callbacks.onMenuStateChange?.(!1)}updateStats({fps:e,frameTime:t,calls:n,triangles:r,chunks:i,pos:a,flyMode:o}){this.config.showPerfHud&&(document.getElementById(`fps`).textContent=Math.round(e),document.getElementById(`frameTime`).textContent=t.toFixed(1),document.getElementById(`calls`).textContent=n,document.getElementById(`triangles`).textContent=r,document.getElementById(`chunks`).textContent=i,document.getElementById(`pos`).textContent=`${Math.round(a.x)}, ${Math.round(a.y)}, ${Math.round(a.z)}`,document.getElementById(`flyMode`).textContent=o)}},c7=class{constructor(e,t){this.getBlockAtWorldPos=t,this.maxDistance=6;let n=new hg(new ug(1.004,1.004,1.004));this.highlightMesh=new ig(n,new uh({color:0,transparent:!0,opacity:.65})),this.highlightMesh.visible=!1,e.add(this.highlightMesh),this.dir=new W,this.hitResult={hit:!1,x:0,y:0,z:0,nx:0,ny:0,nz:0,blockId:0}}update(e){e.getWorldDirection(this.dir);let t=e.position.x,n=e.position.y,r=e.position.z,i=Math.floor(t),a=Math.floor(n),o=Math.floor(r),s=this.dir.x>=0?1:-1,c=this.dir.y>=0?1:-1,l=this.dir.z>=0?1:-1,u=this.dir.x===0?1e30:Math.abs(1/this.dir.x),d=this.dir.y===0?1e30:Math.abs(1/this.dir.y),f=this.dir.z===0?1e30:Math.abs(1/this.dir.z),p=this.dir.x===0?1e30:(this.dir.x>0?i+1-t:t-i)*u,m=this.dir.y===0?1e30:(this.dir.y>0?a+1-n:n-a)*d,h=this.dir.z===0?1e30:(this.dir.z>0?o+1-r:r-o)*f,g=0,_=0,v=0,y=0;for(;y<=this.maxDistance;){let e=this.getBlockAtWorldPos(i,a,o);if(e>0&&e!==7)return this.hitResult.hit=!0,this.hitResult.x=i,this.hitResult.y=a,this.hitResult.z=o,this.hitResult.nx=g,this.hitResult.ny=_,this.hitResult.nz=v,this.hitResult.blockId=e,this.highlightMesh.position.set(i+.5,a+.5,o+.5),this.highlightMesh.visible=!0,this.hitResult;p<m?p<h?(y=p,i+=s,p+=u,g=-s,v=_=0):(y=h,o+=l,h+=f,_=g=0,v=-l):m<h?(y=m,a+=c,m+=d,g=0,_=-c,v=0):(y=h,o+=l,h+=f,_=g=0,v=-l)}return this.hitResult.hit=!1,this.highlightMesh.visible=!1,this.hitResult}},l7=class{constructor(e,t,n){this.scene=e,this.atlas=t,this.getBlockAtWorldPos=n,this.items=[],this.cubeGeo=new ug(.28,.28,.28),this.itemGeo=new ug(.28,.14,.22),this.shadowGeo=new gg(.42,.42),this.shadowGeo.rotateX(-Math.PI/2),this.shadowMat=new q({map:function(){let e=document.createElement(`canvas`);e.width=32,e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,2,16,16,15);return n.addColorStop(0,`rgba(0, 0, 0, 0.55)`),n.addColorStop(1,`rgba(0, 0, 0, 0)`),t.fillStyle=n,t.fillRect(0,0,32,32),new og(e)}(),transparent:!0,depthWrite:!1}),this.itemMaterials={};for(let[e,n]of Object.entries({1:1,2:2,3:3,4:4,5:5,6:7,9:10,10:11,11:12,13:13,14:16,15:17,16:18,17:19,18:20,19:21,20:22,21:23,22:25,23:26,24:27,25:28,26:29,27:30,28:31,29:32,30:33,31:34,32:35,33:36,34:37,35:38,36:39,101:17})){let r=t.texture.clone();r.needsUpdate=!0;let i=n%t.cols,a=Math.floor(n/t.cols);r.repeat.set(1/t.cols,1/t.rows),r.offset.set(i/t.cols,1-(a+1)/t.rows),this.itemMaterials[e]=new q({map:r,alphaTest:.5})}}getMaterialForItem(e){if(this.itemMaterials[e])return this.itemMaterials[e];let t=a[e];if(t?.color){let n=new q({color:t.color});return this.itemMaterials[e]=n,n}return this.itemMaterials[3]}spawn(e,t,n,r){let i=a[r],o=new J(i&&!i.isBlock?this.itemGeo:this.cubeGeo,this.getMaterialForItem(r));o.position.set(e+.5,t+.45,n+.5);let s=new J(this.shadowGeo,this.shadowMat);s.position.set(e+.5,t+.02,n+.5),this.scene.add(o),this.scene.add(s),this.items.push({mesh:o,shadow:s,blockId:r,vx:(Math.random()-.5)*2.2,vy:3.2,vz:(Math.random()-.5)*2.2,age:0})}update(e,t,n){for(let r=this.items.length-1;r>=0;r--){let i=this.items[r];i.age+=e,i.vy-=14*e,i.mesh.position.x+=i.vx*e,i.mesh.position.y+=i.vy*e,i.mesh.position.z+=i.vz*e,i.vx*=Math.exp(-5*e),i.vz*=Math.exp(-5*e);let a=Math.floor(i.mesh.position.x),o=Math.floor(i.mesh.position.y-.14),s=Math.floor(i.mesh.position.z),c=this.getBlockAtWorldPos(a,o,s);c>0&&c!==7&&i.vy<0&&(i.mesh.position.y=o+1.18,i.vy=0),i.mesh.rotation.y+=2.2*e;let l=Math.sin(i.age*4)*.06;i.mesh.position.y+=l*e*10;let u=Math.floor(i.mesh.position.y);for(;u>-64;){let e=this.getBlockAtWorldPos(a,u,s);if(e>0&&e!==7)break;u--}i.shadow.position.set(i.mesh.position.x,u+1.015,i.mesh.position.z);let d=Math.max(0,i.mesh.position.y-(u+1)),f=Math.max(.35,1-d*.25);i.shadow.scale.set(f,f,1);let p=t.x-i.mesh.position.x,m=t.y+.8-i.mesh.position.y,h=t.z-i.mesh.position.z,g=p*p+m*m+h*h;i.age>.35&&g<2.25&&(i.mesh.position.x+=p*8*e,i.mesh.position.y+=m*8*e,i.mesh.position.z+=h*8*e,g<.35&&(this.scene.remove(i.mesh),this.scene.remove(i.shadow),n?.(i.blockId),this.items.splice(r,1)))}}},u7=class{constructor(){this.ctx=null,this.muted=!1}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e}this.ctx.state===`suspended`&&this.ctx.resume()}playTone(e,t,n,r=`sine`,i=.12){if(this.muted)return;this.unlock();let a=this.ctx.currentTime,o=this.ctx.createOscillator(),s=this.ctx.createGain();o.type=r,o.frequency.setValueAtTime(e,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,t),a+n),s.gain.setValueAtTime(i,a),s.gain.exponentialRampToValueAtTime(.001,a+n),o.connect(s),s.connect(this.ctx.destination),o.start(a),o.stop(a+n)}playNoise(e,t,n=.14){if(this.muted)return;this.unlock();let r=this.ctx.currentTime,i=Math.floor(this.ctx.sampleRate*e),a=this.ctx.createBuffer(1,i,this.ctx.sampleRate),o=a.getChannelData(0);for(let e=0;e<i;e++)o[e]=Math.random()*2-1;let s=this.ctx.createBufferSource();s.buffer=a;let c=this.ctx.createBiquadFilter();c.type=`bandpass`,c.frequency.value=t;let l=this.ctx.createGain();l.gain.setValueAtTime(n,r),l.gain.exponentialRampToValueAtTime(.001,r+e),s.connect(c),c.connect(l),l.connect(this.ctx.destination),s.start(r)}playBreak(e){let t=e===3||e>=9?420:e===6?1100:680;this.playNoise(.11,t,.18),this.playTone(150,65,.08,`triangle`,.12)}playPlace(e){let t=e===3||e>=9?240:180;this.playTone(t,t*.6,.07,`square`,.09)}playStep(e){e?this.playNoise(.09,520,.08):this.playNoise(.05,850,.045)}playPickup(){this.playTone(580,980,.09,`sine`,.1)}playBowShoot(){this.playTone(420,140,.14,`triangle`,.12),this.playNoise(.08,1800,.09)}playFuse(){this.playNoise(.55,2800,.14),this.playTone(900,1450,.45,`sawtooth`,.04)}playExplosion(){this.playNoise(.65,160,.35),this.playNoise(.45,420,.25),this.playTone(110,26,.55,`sawtooth`,.24)}playHurt(){this.playTone(210,95,.12,`sawtooth`,.14),this.playNoise(.09,520,.12)}playDoor(){this.playTone(220,140,.09,`triangle`,.14),this.playNoise(.07,650,.1)}};function d7(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new og(r);return i.magFilter=F,i.minFilter=F,i.colorSpace=ni,i}function f7(e){return e===0||e===7||e===28||e===33||e>=37&&e<=40||e===43||e===44}function p7(e){return f7(e)||e===6||e===17||e===19||e===21||e===25}var m7=class{constructor(e,t,n={}){this.scene=e,this.getBlockAtWorldPos=t,this.callbacks=n,this.mobs=[],this.arrows=[],this.explosionEffects=[],this.bodyGeo=new ug(.75,.55,1.05),this.cowBodyGeo=new ug(.82,.65,1.18),this.headGeo=new ug(.48,.48,.48),this.snoutGeo=new ug(.24,.16,.12),this.hornGeo=new ug(.08,.18,.08),this.legGeo=new ug(.2,.38,.2),this.humanTorsoGeo=new ug(.5,.72,.26),this.humanLimbGeo=new ug(.22,.7,.22),this.skelLimbGeo=new ug(.12,.72,.12),this.creeperTorsoGeo=new ug(.5,.8,.28),this.creeperFootGeo=new ug(.24,.38,.24),this.arrowShaftGeo=new ug(.05,.05,.75),this.arrowTipGeo=new ug(.09,.09,.12),this.arrowFletchGeo=new ug(.16,.16,.12),this.arrowShaftMat=new q({color:9067310}),this.arrowTipMat=new q({color:7039851}),this.arrowFletchMat=new q({color:0xf2f2f2}),this.blastSphereGeo=new _g(1,12,10),this.smokeGeo=new ug(.32,.32,.32),this.mats=function(){let e=d7(8,8,e=>{for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.fillStyle=(n+t)%3==0?`#e895a5`:n*t%5==0?`#f7b2c0`:`#f0a0b0`,e.fillRect(n,t,1,1)}),t=d7(8,8,e=>{e.fillStyle=`#f0a0b0`,e.fillRect(0,0,8,8),e.fillStyle=`#e38d9e`,e.fillRect(0,0,8,1),e.fillStyle=`#ffffff`,e.fillRect(1,3,1,1),e.fillRect(6,3,1,1),e.fillStyle=`#141414`,e.fillRect(0,3,1,1),e.fillRect(7,3,1,1)}),n=d7(4,3,e=>{e.fillStyle=`#f4a8b8`,e.fillRect(0,0,4,3),e.fillStyle=`#c96f82`,e.fillRect(0,0,4,1),e.fillStyle=`#5c2834`,e.fillRect(0,1,1,1),e.fillRect(3,1,1,1)}),r=d7(8,8,e=>{for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.fillStyle=(n+t)%2==0?`#f2f2f2`:(n+t*2)%3==0?`#dedede`:`#e8e8e8`,e.fillRect(n,t,1,1)}),i=d7(8,8,e=>{e.fillStyle=`#d4b59c`,e.fillRect(0,0,8,8),e.fillStyle=`#f0f0f0`,e.fillRect(0,0,8,2),e.fillRect(0,2,1,2),e.fillRect(7,2,1,2),e.fillStyle=`#ffffff`,e.fillRect(1,3,1,1),e.fillRect(6,3,1,1),e.fillStyle=`#1a1a1a`,e.fillRect(2,3,1,1),e.fillRect(5,3,1,1),e.fillStyle=`#e09a9a`,e.fillRect(3,5,2,2)}),a=d7(8,8,e=>{e.fillStyle=`#4a3222`,e.fillRect(0,0,8,8),e.fillStyle=`#3b2619`,e.fillRect(0,0,3,3),e.fillRect(5,5,3,3),e.fillStyle=`#dcdcdc`,e.fillRect(4,1,3,3),e.fillRect(1,4,3,3)}),o=d7(8,8,e=>{e.fillStyle=`#4a3222`,e.fillRect(0,0,8,8),e.fillStyle=`#d8d8d8`,e.fillRect(3,1,2,2),e.fillStyle=`#ffffff`,e.fillRect(1,3,1,1),e.fillRect(6,3,1,1),e.fillStyle=`#141414`,e.fillRect(0,3,1,1),e.fillRect(7,3,1,1),e.fillStyle=`#9c928c`,e.fillRect(1,5,6,3),e.fillStyle=`#2e2927`,e.fillRect(2,5,1,1),e.fillRect(5,5,1,1)}),s=d7(8,8,e=>{for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.fillStyle=(n+t)%3==0?`#4d783d`:n*t%4==0?`#659452`:`#588547`,e.fillRect(n,t,1,1)}),c=d7(8,8,e=>{e.fillStyle=`#588547`,e.fillRect(0,0,8,8),e.fillStyle=`#3f6332`,e.fillRect(0,0,8,2),e.fillStyle=`#121c10`,e.fillRect(1,3,2,1),e.fillRect(5,3,2,1),e.fillStyle=`#3d5e30`,e.fillRect(3,4,2,1),e.fillStyle=`#2b4222`,e.fillRect(2,6,4,1)}),l=d7(8,10,e=>{for(let t=0;t<10;t++)for(let n=0;n<8;n++)e.fillStyle=(n+t)%3==0?`#007373`:`#008787`,e.fillRect(n,t,1,1);e.fillStyle=`#4d783d`,e.fillRect(3,0,2,2)}),u=d7(8,8,e=>{for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.fillStyle=(n+t)%3==0?`#bdbdbd`:`#d6d6d6`,e.fillRect(n,t,1,1)}),d=d7(8,8,e=>{e.fillStyle=`#d6d6d6`,e.fillRect(0,0,8,8),e.fillStyle=`#b5b5b5`,e.fillRect(0,0,8,1),e.fillStyle=`#1c1c1c`,e.fillRect(1,3,2,2),e.fillRect(5,3,2,2),e.fillStyle=`#383838`,e.fillRect(3,5,2,1),e.fillStyle=`#242424`,e.fillRect(1,6,6,1)}),f=d7(8,10,e=>{e.fillStyle=`#525252`,e.fillRect(0,0,8,10),e.fillStyle=`#d4d4d4`,e.fillRect(3,0,2,10),e.fillRect(1,1,6,1),e.fillRect(1,3,6,1),e.fillRect(1,5,6,1),e.fillRect(1,7,6,1)}),p=d7(8,8,e=>{let t=[`#4ba83b`,`#3d8f2f`,`#5dc24a`,`#2f7324`,`#6bd158`];for(let n=0;n<8;n++)for(let r=0;r<8;r++)e.fillStyle=t[(r*7+n*13)%t.length],e.fillRect(r,n,1,1)}),m=d7(8,8,e=>{let t=[`#4ba83b`,`#3d8f2f`,`#5dc24a`,`#2f7324`];for(let n=0;n<8;n++)for(let r=0;r<8;r++)e.fillStyle=t[(r*5+n*11)%t.length],e.fillRect(r,n,1,1);e.fillStyle=`#0d0d0d`,e.fillRect(1,2,2,2),e.fillRect(5,2,2,2),e.fillRect(3,4,2,2),e.fillRect(2,5,4,2),e.fillRect(2,6,1,2),e.fillRect(5,6,1,2)}),h=new q({map:e}),g=[h,h,h,h,new q({map:t}),h],_=new q({map:n}),v=new q({map:r}),y=new q({color:0xc9a88e}),b=[v,v,v,y,new q({map:i}),v],x=new q({map:a}),S=new q({color:3876377}),C=new q({color:0x9e9e9e}),w=[x,x,x,S,new q({map:o}),x],T=new q({map:s}),E=new q({map:l}),D=new q({color:3420293}),O=[T,T,T,T,new q({map:c}),T],k=new q({map:u}),A=new q({map:f}),j=[k,k,k,k,new q({map:d}),k],M=new q({color:8015398}),N=new q({color:0xe6e6e6}),ee=new q({map:p});return{pigBodyMat:h,pigHeadMats:g,pigSnoutMat:_,sheepBodyMat:v,sheepHeadMats:b,sheepLegMat:y,cowBodyMat:x,cowHeadMats:w,cowLegMat:S,cowHornMat:C,zombieSkinMat:T,zombieShirtMat:E,zombiePantsMat:D,zombieHeadMats:O,skelBoneMat:k,skelRibMat:A,skelHeadMats:j,bowWoodMat:M,bowStringMat:N,creeperBodyMat:ee,creeperHeadMats:[ee,ee,ee,ee,new q({map:m}),ee],hurtMat:new q({color:0xff4444}),flashWhiteMat:new q({color:0xffffff})}}(),this.rayOrigin=new W,this.rayDir=new W;let r=new Set,i=e=>{Array.isArray(e)?e.forEach(e=>r.add(e)):e&&r.add(e)};for(let[e,t]of Object.entries(this.mats))e!==`hurtMat`&&e!==`flashWhiteMat`&&i(t);this.litMaterials=Array.from(r).map(e=>({mat:e,base:e.color.clone()}))}setAmbientTint(e){if(e)for(let t of this.litMaterials)t.mat.color.copy(t.base).multiply(e)}hasLineOfSight(e,t,n,r,i,a){let o=r-e,s=i-t,c=a-n,l=Math.hypot(o,s,c);if(l<.5)return!0;let u=Math.ceil(l/.35),d=o/u,f=s/u,p=c/u;for(let r=1;r<u;r++){let i=Math.floor(e+d*r),a=Math.floor(t+f*r),o=Math.floor(n+p*r);if(!p7(this.getBlockAtWorldPos(i,a,o)))return!1}return!0}isHostile(e){return e===`zombie`||e===`skeleton`||e===`creeper`}getBodyMat(e){return e===`pig`?this.mats.pigBodyMat:e===`cow`?this.mats.cowBodyMat:e===`sheep`?this.mats.sheepBodyMat:e===`zombie`?this.mats.zombieShirtMat:e===`skeleton`?this.mats.skelRibMat:this.mats.creeperBodyMat}createMobMesh(e){let t=new lc,n=[];if(e===`zombie`){let e=new J(this.humanTorsoGeo,this.mats.zombieShirtMat);e.position.y=1.06,t.add(e);let r=new J(this.headGeo,this.mats.zombieHeadMats);r.position.set(0,1.66,0),t.add(r);let i=new J(this.humanLimbGeo,this.mats.zombieSkinMat);i.position.set(-.36,1.32,.28),i.rotation.x=-Math.PI/2.2;let a=new J(this.humanLimbGeo,this.mats.zombieSkinMat);a.position.set(.36,1.32,.28),a.rotation.x=-Math.PI/2.2,t.add(i,a);let o=new J(this.humanLimbGeo,this.mats.zombiePantsMat);o.position.set(-.13,.35,0);let s=new J(this.humanLimbGeo,this.mats.zombiePantsMat);return s.position.set(.13,.35,0),t.add(o,s),n.push(o,s),{group:t,legs:n,bodyMesh:e,headMesh:r}}if(e===`skeleton`){let e=new J(this.humanTorsoGeo,this.mats.skelRibMat);e.position.y=1.08,t.add(e);let r=new J(this.headGeo,this.mats.skelHeadMats);r.position.set(0,1.68,0),t.add(r);let i=new J(this.skelLimbGeo,this.mats.skelBoneMat);i.position.set(-.32,1.32,.26),i.rotation.x=-Math.PI/2.1;let a=new J(this.skelLimbGeo,this.mats.skelBoneMat);a.position.set(.32,1.32,.26),a.rotation.x=-Math.PI/2.1,t.add(i,a);let o=new lc;o.position.set(.32,1.3,.62);let s=new J(new ug(.06,.56,.06),this.mats.bowWoodMat),c=new J(new ug(.06,.14,.14),this.mats.bowWoodMat);c.position.set(0,.24,-.06);let l=new J(new ug(.06,.14,.14),this.mats.bowWoodMat);l.position.set(0,-.24,-.06);let u=new J(new ug(.02,.52,.02),this.mats.bowStringMat);u.position.set(0,0,-.1),o.add(s,c,l,u),t.add(o);let d=new J(this.skelLimbGeo,this.mats.skelBoneMat);d.position.set(-.13,.36,0);let f=new J(this.skelLimbGeo,this.mats.skelBoneMat);return f.position.set(.13,.36,0),t.add(d,f),n.push(d,f),{group:t,legs:n,bodyMesh:e,headMesh:r}}if(e===`creeper`){let e=new J(this.creeperTorsoGeo,this.mats.creeperBodyMat);e.position.y=.78,t.add(e);let r=new J(this.headGeo,this.mats.creeperHeadMats);r.position.set(0,1.42,0),t.add(r);for(let[e,r,i]of[[-.14,.19,.18],[.14,.19,.18],[-.14,.19,-.18],[.14,.19,-.18]]){let a=new J(this.creeperFootGeo,this.mats.creeperBodyMat);a.position.set(e,r,i),t.add(a),n.push(a)}return{group:t,legs:n,bodyMesh:e,headMesh:r}}let r=e===`cow`,i=e===`pig`,a=this.getBodyMat(e),o=i?this.mats.pigHeadMats:r?this.mats.cowHeadMats:this.mats.sheepHeadMats,s=i?this.mats.pigBodyMat:r?this.mats.cowLegMat:this.mats.sheepLegMat,c=new J(r?this.cowBodyGeo:this.bodyGeo,a);c.position.y=r?.66:.55,t.add(c);let l=new J(this.headGeo,o);if(l.position.set(0,r?.92:.72,r?.72:.62),t.add(l),i){let e=new J(this.snoutGeo,this.mats.pigSnoutMat);e.position.set(0,.64,.9),t.add(e)}else if(r){let e=new J(this.hornGeo,this.mats.cowHornMat);e.position.set(-.22,1.18,.68);let n=new J(this.hornGeo,this.mats.cowHornMat);n.position.set(.22,1.18,.68),t.add(e,n)}let u=r?.22:.19,d=[[-.22,u,.35],[.22,u,.35],[-.22,u,-.35],[.22,u,-.35]];for(let[e,r,i]of d){let a=new J(this.legGeo,s);a.position.set(e,r,i),t.add(a),n.push(a)}return{group:t,legs:n,bodyMesh:c,headMesh:l}}spawnType(e,t){let{group:n,legs:r,bodyMesh:i,headMesh:a}=this.createMobMesh(e);n.position.set(t.x,t.y,t.z),this.scene.add(n);let o=this.isHostile(e);this.mobs.push({type:e,hostile:o,group:n,legs:r,bodyMesh:i,headMesh:a,vx:0,vy:0,vz:0,yaw:Math.random()*Math.PI*2,aiTimer:Math.random()*2,moving:!1,walkPhase:0,hp:o?20:10,hurtTimer:0,attackCooldown:1,fuseTimer:0,fuseStarted:!1,sunBurnTimer:0,losTimer:Math.random()*.2,cachedCanSee:!1})}spawnNear(e,t=8,n=!1){for(let r=0;r<t&&!(this.mobs.length>=18);r++){let t=Math.random()*Math.PI*2,r=(n?16:10)+Math.random()*20,i=Math.floor(e.x+Math.cos(t)*r),a=Math.floor(e.z+Math.sin(t)*r),o=126;for(;o>62&&this.getBlockAtWorldPos(i,o,a)===0;)o--;let s=this.getBlockAtWorldPos(i,o,a);if(s!==1&&s!==4&&s!==22&&s!==3&&s!==14)continue;let c=Math.random(),l=n?c<.38?`zombie`:c<.72?`skeleton`:`creeper`:c<.34?`pig`:c<.67?`sheep`:`cow`;this.spawnType(l,{x:i+.5,y:o+1,z:a+.5})}}fireArrow(e,t){let n=new lc,r=new J(this.arrowShaftGeo,this.arrowShaftMat),i=new J(this.arrowTipGeo,this.arrowTipMat);i.position.z=.38;let a=new J(this.arrowFletchGeo,this.arrowFletchMat);a.position.z=-.34,n.add(r,i,a),n.position.copy(e),this.scene.add(n);let o=t.x-e.x,s=t.y+1.15-e.y,c=t.z-e.z,l=(Math.hypot(o,c)||1)/22,u=o/l+(Math.random()-.5)*22*.04,d=c/l+(Math.random()-.5)*22*.04,f=(s+8*l*l)/l+(Math.random()-.5)*.6;this.arrows.push({mesh:n,vx:u,vy:f,vz:d,stuck:!1,age:0}),this.callbacks.onArrowShoot?.()}spawnExplosionEffect(e){let t=new q({color:0xffcc66,transparent:!0,opacity:.85,depthWrite:!1}),n=new J(this.blastSphereGeo,t);n.position.copy(e),n.scale.setScalar(.5),this.scene.add(n);let r=[];for(let t=0;t<26;t++){let n=new q({color:t<10?t%2==0?0xff7711:0xffdd44:t%2==0?5592405:8947848,transparent:!0,opacity:.92}),i=new J(this.smokeGeo,n);i.position.copy(e);let a=Math.random()*Math.PI*2,o=(Math.random()-.2)*Math.PI*.65,s=4+Math.random()*9;this.scene.add(i),r.push({mesh:i,vx:Math.cos(a)*Math.cos(o)*s,vy:Math.sin(o)*s+3.5,vz:Math.sin(a)*Math.cos(o)*s})}this.explosionEffects.push({sphere:n,particles:r,age:0,maxAge:1.1})}updateArrowsAndEffects(e,t,n){for(let r=this.arrows.length-1;r>=0;r--){let i=this.arrows[r];if(i.age+=e,i.age>8){this.scene.remove(i.mesh),this.arrows.splice(r,1);continue}if(i.stuck)continue;i.vy-=16*e;let a=i.mesh.position.x+i.vx*e,o=i.mesh.position.y+i.vy*e,s=i.mesh.position.z+i.vz*e;if(i.mesh.lookAt(a,o,s),i.mesh.position.set(a,o,s),!f7(this.getBlockAtWorldPos(Math.floor(a),Math.floor(o),Math.floor(s))))i.stuck=!0;else if(n===`survival`&&t){let e=a-t.x,n=s-t.z;if(e*e+n*n<.42*.42&&o>=t.y&&o<=t.y+1.8){let e=Math.hypot(i.vx,i.vz)||1;this.callbacks.onPlayerHit?.(4,{x:i.vx/e*5.5,y:3.2,z:i.vz/e*5.5}),this.scene.remove(i.mesh),this.arrows.splice(r,1)}}}for(let t=this.explosionEffects.length-1;t>=0;t--){let n=this.explosionEffects[t];n.age+=e;let r=n.age/n.maxAge;if(r>=1){this.scene.remove(n.sphere),n.sphere.material.dispose();for(let e of n.particles)this.scene.remove(e.mesh),e.mesh.material.dispose();this.explosionEffects.splice(t,1);continue}let i=Math.min(1,n.age/.28);n.sphere.scale.setScalar(.5+i*3.4),n.sphere.material.opacity=Math.max(0,.85*(1-i));for(let t of n.particles)t.vy-=10*e,t.vx*=Math.exp(-2.2*e),t.vz*=Math.exp(-2.2*e),t.mesh.position.x+=t.vx*e,t.mesh.position.y+=t.vy*e,t.mesh.position.z+=t.vz*e,t.mesh.rotation.x+=4*e,t.mesh.rotation.y+=3*e,t.mesh.material.opacity=Math.max(0,.92*(1-r))}}update(e,t,{daylight:n=1,gamemode:r=`survival`,maxMobs:i=10}={}){this.updateArrowsAndEffects(e,t,r);let a=Math.ceil(i*.6),o=Math.max(0,i-a),s=0;for(let e=0;e<this.mobs.length;e++)this.mobs[e].hostile||s++;let c=this.mobs.length-s;this.mobs.length<i&&s<a&&Math.random()<.025&&this.spawnNear(t,1,!1),this.mobs.length<i&&n<.45&&c<o&&Math.random()<.035&&this.spawnNear(t,1,!0);for(let i=this.mobs.length-1;i>=0;i--){let a=this.mobs[i],o=t.x-a.group.position.x,s=t.y-a.group.position.y,c=t.z-a.group.position.z,l=o*o+c*c;if(l>4096){this.scene.remove(a.group),this.mobs.splice(i,1);continue}let u=Math.sqrt(l);if((a.type===`zombie`||a.type===`skeleton`)&&n>.72&&(a.sunBurnTimer+=e,a.sunBurnTimer>=1.5&&(a.sunBurnTimer=0,a.hp-=3,a.hurtTimer=.25,a.hp<=0))){this.scene.remove(a.group),this.mobs.splice(i,1);continue}a.hurtTimer>0&&(a.hurtTimer-=e,a.bodyMesh.material=a.hurtTimer>0?this.mats.hurtMat:this.getBodyMat(a.type)),a.attackCooldown>0&&(a.attackCooldown-=e);let d=!1;if(a.hostile&&r===`survival`&&u<22?(a.losTimer-=e,a.losTimer<=0&&(a.losTimer=.2,a.cachedCanSee=this.hasLineOfSight(a.group.position.x,a.group.position.y+1.45,a.group.position.z,t.x,t.y+1.25,t.z)),d=a.cachedCanSee):a.cachedCanSee=!1,d){if(a.yaw=Math.atan2(o,c),a.type===`creeper`){if(u<3.2||a.fuseStarted&&u<5.5){a.fuseStarted||(a.fuseStarted=!0,this.callbacks.onCreeperFuse?.()),a.fuseTimer+=e,a.moving=!1,a.vx=0,a.vz=0;let t=a.fuseTimer/1.5,n=1+t*.26+Math.sin(a.fuseTimer*35)*.05;a.group.scale.set(n,1+t*.16,n);let r=Math.floor(a.fuseTimer*(8+t*16))%2==0;if(a.bodyMesh.material=r?this.mats.flashWhiteMat:this.mats.creeperBodyMat,a.fuseTimer>=1.5){let e=a.group.position.clone();e.y+=.8,this.scene.remove(a.group),this.mobs.splice(i,1),this.spawnExplosionEffect(e),this.callbacks.onCreeperExplode?.(e,3);continue}}else a.fuseStarted&&(a.fuseStarted=!1,a.fuseTimer=0,a.group.scale.set(1,1,1),a.bodyMesh.material=this.mats.creeperBodyMat),a.moving=!0,a.hurtTimer<=0&&(a.vx=Math.sin(a.yaw)*2.7,a.vz=Math.cos(a.yaw)*2.7)}else if(a.type===`zombie`){if(a.moving=u>1.3,a.hurtTimer<=0){let e=a.moving?2.85:0;a.vx=Math.sin(a.yaw)*e,a.vz=Math.cos(a.yaw)*e}if(u<1.8&&Math.abs(s)<1.8&&a.attackCooldown<=0){a.attackCooldown=1.1;let e=1/(u||1);this.callbacks.onPlayerHit?.(3,{x:o*e*5,y:3.4,z:c*e*5})}}else if(a.type===`skeleton`&&(u>13?(a.moving=!0,a.hurtTimer<=0&&(a.vx=Math.sin(a.yaw)*2.5,a.vz=Math.cos(a.yaw)*2.5)):u<5.5?(a.moving=!0,a.hurtTimer<=0&&(a.vx=-Math.sin(a.yaw)*2,a.vz=-Math.cos(a.yaw)*2)):(a.moving=!1,a.hurtTimer<=0&&(a.vx=0,a.vz=0)),u<18&&a.attackCooldown<=0)){a.attackCooldown=2.2;let e=new W(a.group.position.x,a.group.position.y+1.45,a.group.position.z);this.fireArrow(e,t)}}else if(a.type===`creeper`&&a.fuseStarted&&(a.fuseStarted=!1,a.fuseTimer=0,a.group.scale.set(1,1,1),a.bodyMesh.material=this.mats.creeperBodyMat),a.aiTimer-=e,a.aiTimer<=0&&(a.aiTimer=1.5+Math.random()*3,a.moving=Math.random()>.35,a.yaw+=(Math.random()-.5)*2.5),a.hurtTimer<=0){let e=a.moving?1.8:0;a.vx=Math.sin(a.yaw)*e,a.vz=Math.cos(a.yaw)*e}a.group.rotation.y=a.yaw;let f=Math.floor(a.group.position.x),p=Math.floor(a.group.position.z),m=this.getBlockAtWorldPos(f,Math.floor(a.group.position.y+.15),p),h=this.getBlockAtWorldPos(f,Math.floor(a.group.position.y+.55),p),g=m===7||h===7;g?(a.vx*=.45,a.vz*=.45,a.vy-=7.5*e,h===7&&(a.vy=Math.min(a.vy+16*e,1.4)),a.vy*=Math.exp(-3.2*e)):a.vy-=22*e;let _=a.group.position.x+a.vx*e,v=a.group.position.z+a.vz*e,y=Math.floor(a.group.position.y+.15),b=this.getBlockAtWorldPos(Math.floor(_),y,Math.floor(v)),x=this.getBlockAtWorldPos(Math.floor(_),y+1,Math.floor(v));f7(b)?(a.group.position.x=_,a.group.position.z=v):f7(x)&&(a.vy<=0||g)?a.vy=g?5.6:7:a.hostile||(a.yaw+=Math.PI*.7),a.group.position.y+=a.vy*e;let S=Math.floor(a.group.position.x),C=Math.floor(a.group.position.y),w=Math.floor(a.group.position.z);if(!f7(this.getBlockAtWorldPos(S,C,w))&&a.vy<0&&(a.group.position.y=C+1,a.vy=0),a.moving){a.walkPhase+=e*8;let t=Math.sin(a.walkPhase)*.5;for(let e=0;e<a.legs.length;e++)a.legs[e].rotation.x=(e%2==0?1:-1)*t}else for(let e=0;e<a.legs.length;e++)a.legs[e].rotation.x=0}}tryHitMob(e,t,n=4){e.getWorldPosition(this.rayOrigin),e.getWorldDirection(this.rayDir);let r=null,i=4.2;for(let e=0;e<this.mobs.length;e++){let t=this.mobs[e];if(t.hurtTimer>0)continue;let n=t.group.position.x,a=t.group.position.y+(t.hostile?.95:.55),o=t.group.position.z,s=n-this.rayOrigin.x,c=a-this.rayOrigin.y,l=o-this.rayOrigin.z,u=s*this.rayDir.x+c*this.rayDir.y+l*this.rayDir.z;u<0||u>i||s*s+c*c+l*l-u*u<.65&&(i=u,r=t)}if(!r)return!1;if(r.hp-=n,r.hurtTimer=.45,r.vx=this.rayDir.x*7.5,r.vz=this.rayDir.z*7.5,r.vy=4.5,r.moving=!0,r.aiTimer=2,r.hp<=0){let e=this.mobs.indexOf(r);e!==-1&&(this.scene.remove(r.group),this.mobs.splice(e,1)),t?.(r.type,r.group.position)}return!0}};function h7(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new og(r);return i.magFilter=F,i.minFilter=F,i.colorSpace=ni,i}var g7=class{constructor(e,t){this.camera=e,this.atlas=t,this.currentBlockId=-1,this.swingProgress=0,this.isSwinging=!1,this.bobTime=0,this.equipProgress=1,this.pivot=new lc,this.pivot.position.set(.55,-.45,-.75),this.camera.add(this.pivot);let n=new ug(.22,.66,.22);this.armMesh=new J(n,function(){let e=h7(4,12,e=>{for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillStyle=t===3?`#008c8c`:(n+t)%2==0?`#00a8a8`:`#009c9c`,e.fillRect(n,t,1,1);let t=[`#b87d56`,`#ad724c`,`#c28860`,`#a36843`];for(let n=4;n<12;n++)for(let r=0;r<4;r++){let i=(r*3+n*5)%t.length;e.fillStyle=n===4?`#945d3b`:t[i],e.fillRect(r,n,1,1)}}),t=h7(4,4,e=>{for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillStyle=(n+t)%2==0?`#b87d56`:`#a66d48`,e.fillRect(n,t,1,1)}),n=h7(4,4,e=>{for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillStyle=(n+t)%2==0?`#00b0b0`:`#009999`,e.fillRect(n,t,1,1)});return[new q({map:e,color:0xe6e6e6}),new q({map:e,color:0xd0d0d0}),new q({map:n}),new q({map:t}),new q({map:e}),new q({map:e,color:0xdadada})]}()),this.armMesh.position.set(.06,-.14,.08),this.armMesh.rotation.set(-1.15,.25,-.35),this.pivot.add(this.armMesh);let r=new ug(.34,.34,.34);this.blockMaterials={};let i={1:[1,1,0,2,1,1],2:[2,2,2,2,2,2],3:[3,3,3,3,3,3],4:[4,4,4,4,4,4],5:[5,5,6,6,5,5],6:[7,7,7,7,7,7],8:[9,9,9,9,9,9],9:[10,10,10,10,10,10],10:[11,11,11,11,11,11],11:[12,12,12,12,12,12],13:[14,14,15,15,13,14],14:[16,16,16,16,16,16],15:[17,17,17,17,17,17],16:[18,18,6,6,18,18],17:[19,19,19,19,19,19],18:[20,20,6,6,20,20],19:[21,21,21,21,21,21],20:[22,22,6,6,22,22],21:[23,23,23,23,23,23],22:[25,25,24,2,25,25],23:[26,26,26,26,26,26],24:[27,27,27,27,27,27],25:[28,28,28,28,28,28],26:[29,29,41,41,29,29],27:[2,2,30,2,2,2],28:[31,31,31,31,31,31],29:[32,32,32,32,32,32],30:[33,33,33,33,33,33],31:[34,34,34,34,34,34],32:[35,35,35,35,35,35],33:[36,36,36,36,36,36],34:[2,2,37,2,2,2],35:[38,38,42,42,38,38],36:[40,40,40,40,39,40],101:[17,17,17,17,17,17]},a=[.85,.85,1,.72,.92,.92];for(let[e,n]of Object.entries(i))this.blockMaterials[e]=n.map((e,n)=>{let r=t.texture.clone();r.needsUpdate=!0;let i=e%t.cols,o=Math.floor(e/t.cols);r.repeat.set(1/t.cols,1/t.rows),r.offset.set(i/t.cols,1-(o+1)/t.rows);let s=a[n];return new q({map:r,color:new K(s,s,s),alphaTest:.5})});this.blockMesh=new J(r,this.blockMaterials[1]),this.blockMesh.rotation.set(.15,Math.PI/4,-.08),this.pivot.add(this.blockMesh);let o=new gg(.42,.42);this.itemMaterials={},this.itemMesh=new J(o,new q({transparent:!0,alphaTest:.5,side:2})),this.itemMesh.position.set(-.02,.04,.02),this.itemMesh.rotation.set(.08,-.55,.12),this.itemMesh.visible=!1,this.pivot.add(this.itemMesh),this.setHeldBlock(0)}getItemPlaneMaterial(e){if(this.itemMaterials[e])return this.itemMaterials[e];let t=i(e),n=new Image,r=new co(n);r.magFilter=F,r.minFilter=F,r.colorSpace=ni,n.onload=()=>{r.needsUpdate=!0},n.src=t;let a=new q({map:r,transparent:!0,alphaTest:.5,side:2});return this.itemMaterials[e]=a,a}setHeldBlock(e){if(e!==this.currentBlockId){if(this.currentBlockId=e,this.equipProgress=0,e>0&&this.blockMaterials[e]&&e!==33&&e!==28)this.armMesh.visible=!1,this.blockMesh.visible=!0,this.itemMesh.visible=!1,this.blockMesh.material=this.blockMaterials[e];else if(e>0&&a[e]){this.armMesh.visible=!1,this.blockMesh.visible=!1,this.itemMesh.visible=!0,this.itemMesh.material=this.getItemPlaneMaterial(e);let t=a[e]?.category===`tools`;this.itemMesh.rotation.set(t?.15:.06,t?-.75:-.45,t?.25:.08)}else this.armMesh.visible=!0,this.blockMesh.visible=!1,this.itemMesh.visible=!1}}swing(){this.isSwinging=!0,this.swingProgress=0}update(e,t,n,r,i){this.setHeldBlock(t),this.equipProgress<1&&(this.equipProgress=Math.min(1,this.equipProgress+e*7)),!i&&r&&n>.4?this.bobTime+=e*n*2.1:this.bobTime+=e*1.2;let a=!i&&r&&n>.4?.025:.004,o=Math.cos(this.bobTime*.5)*a,s=Math.abs(Math.sin(this.bobTime))*a,c=0,l=0,u=0;if(this.isSwinging){if(this.swingProgress+=e*4.5,this.swingProgress>=1)this.swingProgress=0,this.isSwinging=!1;else{let e=Math.sin(this.swingProgress*Math.PI);c=-e*.85,l=e*.45,u=-e*.14}}let d=(1-this.equipProgress)*-.28;this.pivot.position.set(.55+o,-.45-s+d,-.75+u),this.pivot.rotation.set(c,l,-l*.4)}},_7={grass:1,grass_block:1,dirt:2,stone:3,sand:4,wood:5,log:5,oak_log:5,leaves:6,oak_leaves:6,water:7,bedrock:8,coal_ore:9,iron_ore:10,diamond_ore:11,table:12,crafting_table:12,furnace:13,cobble:14,cobblestone:14,planks:15,oak_planks:15,spruce_log:16,spruce_leaves:17,birch_log:18,birch_leaves:19,acacia_log:20,acacia_leaves:21,snow:22,snowy_grass:22,sandstone:23,gravel:24,glass:25,hay:26,hay_bale:26,farmland:27,wheat_crops:28,gold_ore:29,spruce_planks:30,birch_planks:31,acacia_planks:32,torch:33,torches:33,path:34,grass_path:34,pumpkin:35,chest:36,door:41,oak_door:41,stick:102,sticks:102,iron:110,iron_ingot:110,diamond:111,coal:112,gold:118,gold_ingot:118,porkchop:201,raw_porkchop:201,mutton:202,raw_mutton:202,cooked_porkchop:203,cooked_mutton:204,wheat:205,bread:206,apple:207,beef:208,raw_beef:208,steak:209},e9=function(){let e={..._7};for(let[t,n]of Object.entries(a)){let r=parseInt(t,10),i=n.name.toLowerCase().replace(/[^a-z0-9]+/g,`_`).replace(/^_|_$/g,``);i in e||(e[i]=r)}return e}(),t9=[`help`,`gamemode`,`gm`,`time`,`weather`,`tp`,`teleport`,`spawn`,`give`,`kit`,`summon`,`kill`,`setblock`,`fill`,`fly`,`heal`,`feed`,`xp`,`clear`,`seed`,`pos`,`host`,`join`],n9={starter:[[103,1],[106,1],[114,1],[206,8],[33,16]],iron:[[105,1],[121,1],[123,1],[116,1],[125,1],[126,1],[127,1],[128,1],[203,16]],diamond:[[113,1],[122,1],[124,1],[117,1],[129,1],[130,1],[131,1],[132,1],[209,16]],food:[[203,16],[204,16],[209,16],[206,16],[207,16]],builder:[[15,64],[14,64],[25,32],[33,32],[41,6],[12,1],[13,1],[36,2]]},r9=class{constructor(e){this.callbacks=e,this.isOpen=!1,this.history=[],this.historyIdx=-1,this.injectUI(),this.setupListeners()}injectUI(){let e=document.createElement(`style`);e.textContent=`
      .mc-chat-log {
        position: fixed;
        bottom: 95px;
        left: 12px;
        width: 480px;
        max-width: 88vw;
        display: flex;
        flex-direction: column;
        gap: 3px;
        pointer-events: none;
        z-index: 1002;
        font-family: monospace;
        font-size: 13px;
      }
      .mc-chat-msg {
        background: rgba(0, 0, 0, 0.58);
        color: #ffffff;
        padding: 4px 8px;
        text-shadow: 1px 1px 0 #000;
        transition: opacity 0.4s;
      }
      .mc-chat-msg.error { color: #ff6b6b; }
      .mc-chat-msg.system { color: #cfcfcf; font-style: italic; }
      .mc-chat-msg.success { color: #8dff7a; }
      .mc-chat-input-wrap {
        position: fixed;
        bottom: 12px;
        left: 12px;
        right: 12px;
        display: none;
        z-index: 2400;
        pointer-events: auto;
      }
      .mc-chat-input-wrap.open { display: block; }
      .mc-chat-input {
        width: 100%;
        box-sizing: border-box;
        background: rgba(0, 0, 0, 0.86);
        border: 1px solid rgba(255, 255, 255, 0.45);
        color: #ffffff;
        font-family: monospace;
        font-size: 14px;
        padding: 8px 10px;
        outline: none;
      }
    `,document.head.appendChild(e),this.logEl=document.createElement(`div`),this.logEl.className=`mc-chat-log`,this.inputWrap=document.createElement(`div`),this.inputWrap.className=`mc-chat-input-wrap`,this.inputWrap.innerHTML=`<input type="text" class="mc-chat-input" id="mcChatInput" placeholder="Chat or command (/help, /give, /kit, /tp, /time, /weather, /summon, /fill) — Tab to autocomplete" autocomplete="off" />`,document.body.appendChild(this.logEl),document.body.appendChild(this.inputWrap),this.inputEl=document.getElementById(`mcChatInput`)}log(e,t=`normal`){let n=document.createElement(`div`);for(n.className=`mc-chat-msg ${t}`,n.textContent=e,this.logEl.appendChild(n);this.logEl.children.length>10;)this.logEl.removeChild(this.logEl.firstChild);setTimeout(()=>{this.isOpen||(n.style.opacity=`0`)},7500),setTimeout(()=>{n.parentNode&&n.parentNode.removeChild(n)},8200)}open(e=``){if(!this.isOpen){this.isOpen=!0,this.inputWrap.classList.add(`open`),this.inputEl.value=e;for(let e of this.logEl.children)e.style.opacity=`1`;document.pointerLockElement&&document.exitPointerLock(),this.callbacks.onOpenStateChange?.(!0),setTimeout(()=>{this.inputEl.focus(),this.inputEl.setSelectionRange(this.inputEl.value.length,this.inputEl.value.length)},15)}}close(){this.isOpen&&(this.isOpen=!1,this.inputWrap.classList.remove(`open`),this.inputEl.blur(),this.callbacks.onOpenStateChange?.(!1))}handleAutocomplete(){let e=this.inputEl.value;if(!e.startsWith(`/`))return;let t=e.slice(1).split(/\s+/);if(t.length===1){let e=t[0].toLowerCase(),n=t9.find(t=>t.startsWith(e));n&&(this.inputEl.value=`/${n} `)}else if(t[0].toLowerCase()===`give`&&t.length===2){let e=t[1].toLowerCase(),n=Object.keys(e9).find(t=>t.startsWith(e));n&&(this.inputEl.value=`/give ${n} `)}else if(t[0].toLowerCase()===`kit`&&t.length===2){let e=t[1].toLowerCase(),n=Object.keys(n9).find(t=>t.startsWith(e));n&&(this.inputEl.value=`/kit ${n}`)}else if(t[0].toLowerCase()===`summon`&&t.length===2){let e=t[1].toLowerCase(),n=[`zombie`,`skeleton`,`creeper`,`pig`,`sheep`,`cow`].find(t=>t.startsWith(e));n&&(this.inputEl.value=`/summon ${n} `)}}setupListeners(){window.addEventListener(`keydown`,e=>{if(this.isOpen){if(e.key===`Escape`)e.preventDefault(),e.stopImmediatePropagation(),this.close();else if(e.key===`Tab`)e.preventDefault(),e.stopImmediatePropagation(),this.handleAutocomplete();else if(e.key===`Enter`){e.preventDefault(),e.stopImmediatePropagation();let t=this.inputEl.value.trim();t&&(this.history.push(t),this.historyIdx=this.history.length,this.execute(t)),this.close()}else e.key===`ArrowUp`?(e.preventDefault(),this.historyIdx>0&&(this.historyIdx--,this.inputEl.value=this.history[this.historyIdx])):e.key===`ArrowDown`&&(e.preventDefault(),this.historyIdx<this.history.length-1?(this.historyIdx++,this.inputEl.value=this.history[this.historyIdx]):(this.historyIdx=this.history.length,this.inputEl.value=``))}else this.callbacks.isMenuOpen?.()||(e.code===`Slash`||e.key===`/`?(e.preventDefault(),e.stopImmediatePropagation(),this.open(`/`)):(e.code===`KeyT`||e.key===`t`||e.key===`T`)&&(e.preventDefault(),e.stopImmediatePropagation(),this.open(``)))},!0)}resolveItemId(e){if(!e)return 0;let t=e.toLowerCase();if(t===`air`)return 0;if(/^\d+$/.test(t)){let e=parseInt(t,10);return a[e]?e:0}return e9[t]||0}parseCoord(e,t){return e?e===`~`?t:e.startsWith(`~`)?t+(parseFloat(e.slice(1))||0):parseFloat(e):NaN}execute(e){if(!e.startsWith(`/`)){let t=this.callbacks.getUsername?.()||`Player`;this.log(`<${t}> ${e}`),this.callbacks.onSendChat?.(e);return}let t=e.slice(1).trim().split(/\s+/),n=t[0].toLowerCase();if(n===`help`){let e=(t[1]||``).toLowerCase();e===`world`?this.log(`World: /time <day|noon|sunset|night|midnight>, /weather <clear|rain> [sec], /setblock <x y z block>, /fill <x1 y1 z1 x2 y2 z2 block>, /seed, /pos`,`system`):e===`player`?this.log(`Player: /gamemode <survival|creative|spectator>, /fly, /tp <x y z|spawn>, /spawn, /heal, /feed, /xp <add|set> <lvl>, /clear, /kill [self|mobs|hostiles]`,`system`):e===`items`?this.log(`Items/Mobs: /give <item|id> [count], /kit <starter|iron|diamond|food|builder>, /summon <zombie|skeleton|creeper|pig|sheep|cow> [count]`,`system`):(this.log(`Commands: /gamemode, /fly, /tp, /spawn, /give, /kit, /summon, /kill, /time, /weather, /setblock, /fill, /heal, /feed, /xp, /clear, /seed, /pos, /host, /join`,`system`),this.log(`Tip: Type /help world, /help player, or /help items for details. Press Tab to autocomplete!`,`system`))}else if(n===`weather`){let e=(t[1]||``).toLowerCase(),n=t[2]?parseInt(t[2],10):null;if(e!==`clear`&&e!==`rain`){this.log(`Usage: /weather <clear|rain> [seconds]`,`error`);return}this.callbacks.onWeatherChange?.(e,Number.isFinite(n)?n:null),this.log(`Weather set to ${e}${Number.isFinite(n)?` (${n}s)`:``}`,`success`)}else if(n===`time`){let e=(t[1]||``).toLowerCase(),n=e===`set`||e===`add`?(t[2]||``).toLowerCase():e,r={day:.12,noon:.25,sunset:.48,dusk:.48,night:.68,midnight:.75,dawn:.02};if(e===`add`){let e=parseFloat(n);if(Number.isNaN(e)){this.log(`Usage: /time add <0.0-1.0 or ticks>`,`error`);return}let t=Math.abs(e)>1?e/24e3:e;this.callbacks.onTimeAdd?.(t),this.log(`Advanced time by ${e}`,`success`);return}if(n in r){this.callbacks.onTimeSet?.(r[n]),this.log(`Set time to ${n}`,`success`);return}let i=parseFloat(n);if(!Number.isNaN(i)){let e=i>1?i%24e3/24e3:Math.max(0,Math.min(1,i));this.callbacks.onTimeSet?.(e),this.log(`Set time to ${i}`,`success`);return}this.log(`Usage: /time <day|noon|sunset|night|midnight|dawn> or /time add <amount>`,`error`)}else if(n===`summon`){let e=(t[1]||``).toLowerCase(),n=Math.min(10,Math.max(1,parseInt(t[2],10)||1));if(![`zombie`,`skeleton`,`creeper`,`pig`,`sheep`,`cow`].includes(e)){this.log(`Usage: /summon <zombie|skeleton|creeper|pig|sheep|cow> [1-10]`,`error`);return}for(let t=0;t<n;t++)this.callbacks.onSummon?.(e);this.log(`Summoned ${n}x ${e}`,`success`)}else if(n===`kit`){let e=(t[1]||``).toLowerCase(),n=n9[e];if(!n){this.log(`Available kits: ${Object.keys(n9).join(`, `)}`,`error`);return}for(let[e,t]of n)this.callbacks.onGive?.(e,t);this.log(`Equipped kit [${e}]`,`success`)}else if(n===`fly`){let e=this.callbacks.onToggleFly?.();this.log(`Flight mode: ${e?`ON`:`OFF`}`,`success`)}else if(n===`spawn`)this.callbacks.onSpawnTeleport?.(),this.log(`Teleported to world spawn`,`success`);else if(n===`seed`){let e=this.callbacks.getSeed?.();this.log(`World Seed: ${e??`Unknown`}`,`system`)}else if(n===`pos`||n===`locate`){let e=this.callbacks.getPosInfo?.();e&&this.log(e,`system`)}else if(n===`feed`)this.callbacks.onFeed?.(),this.log(`Restored hunger and saturation`,`success`);else if(n===`xp`){let e=(t[1]||``).toLowerCase(),n=parseInt(t[2],10);if(e!==`add`&&e!==`set`||Number.isNaN(n)){this.log(`Usage: /xp <add|set> <levels>`,`error`);return}this.callbacks.onXp?.(e,n),this.log(`${e===`add`?`Added`:`Set`} XP level (${n})`,`success`)}else if(n===`setblock`){if(t.length<5){this.log(`Usage: /setblock <x> <y> <z> <block|air>`,`error`);return}let e=this.callbacks.getPlayerPos(),n=Math.floor(this.parseCoord(t[1],e.x)),r=Math.floor(this.parseCoord(t[2],e.y)),i=Math.floor(this.parseCoord(t[3],e.z)),o=t[4].toLowerCase(),s=o===`air`?0:this.resolveItemId(o);if(Number.isNaN(n)||Number.isNaN(r)||Number.isNaN(i)||o!==`air`&&(!s||!a[s]?.isBlock)){this.log(`Invalid coordinates or block name.`,`error`);return}this.callbacks.onSetBlock?.(n,r,i,s),this.log(`Placed ${o} at ${n}, ${r}, ${i}`,`success`)}else if(n===`fill`){if(t.length<8){this.log(`Usage: /fill <x1> <y1> <z1> <x2> <y2> <z2> <block|air>`,`error`);return}let e=this.callbacks.getPlayerPos(),n=Math.floor(this.parseCoord(t[1],e.x)),r=Math.floor(this.parseCoord(t[2],e.y)),i=Math.floor(this.parseCoord(t[3],e.z)),o=Math.floor(this.parseCoord(t[4],e.x)),s=Math.floor(this.parseCoord(t[5],e.y)),c=Math.floor(this.parseCoord(t[6],e.z)),l=t[7].toLowerCase(),u=l===`air`?0:this.resolveItemId(l);if([n,r,i,o,s,c].some(Number.isNaN)||l!==`air`&&(!u||!a[u]?.isBlock)){this.log(`Invalid fill coordinates or block name.`,`error`);return}let d=this.callbacks.onFill?.(n,r,i,o,s,c,u)||0;this.log(`Filled ${d} blocks with ${l}`,`success`)}else if(n===`host`)this.callbacks.onHostRoom?.(t[1]||``);else if(n===`join`){let e=t[1],n=t[2],r=t[3];if(!e||!n){this.log(`Usage: /join <CODE> <ws://or-wss://url> [name]`,`error`);return}this.callbacks.onJoinRoom?.({room:e.toUpperCase(),url:n,name:r})}else if(n===`gamemode`||n===`gm`){let e=(t[1]||``).toLowerCase(),n=null;if(e===`creative`||e===`c`||e===`1`?n=`creative`:e===`survival`||e===`s`||e===`0`?n=`survival`:(e===`spectator`||e===`sp`||e===`3`)&&(n=`spectator`),!n){this.log(`Usage: /gamemode <survival|creative|spectator>`,`error`);return}this.callbacks.onGamemodeChange?.(n),this.log(`Set own game mode to ${n.charAt(0).toUpperCase()+n.slice(1)} Mode`,`success`)}else if(n===`tp`||n===`teleport`){if((t[1]||``).toLowerCase()===`spawn`){this.callbacks.onSpawnTeleport?.(),this.log(`Teleported to world spawn`,`success`);return}if(t.length<4){this.log(`Usage: /tp <x> <y> <z> (supports ~ relative) or /tp spawn`,`error`);return}let e=this.callbacks.getPlayerPos(),n=this.parseCoord(t[1],e.x),r=this.parseCoord(t[2],e.y),i=this.parseCoord(t[3],e.z);if(Number.isNaN(n)||Number.isNaN(r)||Number.isNaN(i)){this.log(`Invalid coordinates.`,`error`);return}this.callbacks.onTeleport?.(n,r,i),this.log(`Teleported Player to ${n.toFixed(1)}, ${r.toFixed(1)}, ${i.toFixed(1)}`,`success`)}else if(n===`give`){let e=(t[1]||``).toLowerCase(),n=Math.min(64,Math.max(1,parseInt(t[2],10)||1)),r=this.resolveItemId(e);if(!r){this.log(`Unknown item "${e}". Press Tab after /give to autocomplete!`,`error`);return}this.callbacks.onGive?.(r,n),this.log(`Gave ${n}x ${a[r].name}`,`success`)}else if(n===`clear`)this.callbacks.onClear?.(),this.log(`Cleared inventory`,`system`);else if(n===`heal`)this.callbacks.onHeal?.(),this.log(`Restored health, hunger, and saturation`,`success`);else if(n===`kill`){let e=(t[1]||`self`).toLowerCase();if(e===`mobs`||e===`hostiles`||e===`all`){let t=this.callbacks.onKillMobs?.(e)||0;this.log(`Removed ${t} ${e===`hostiles`?`hostile `:``}mobs`,`success`)}else this.callbacks.onRespawn?.(),this.log(`Player fell out of the world`,`system`)}else this.log(`Unknown command: /${n}. Type /help for a list of commands.`,`error`)}},i9={1:.65,2:.6,3:1.85,4:.55,5:1.4,6:.25,8:1/0,9:2.2,10:2.6,11:3.2,12:1.5,13:2.2,14:1.85,15:1.2,16:1.4,17:.25,18:1.4,19:.25,20:1.4,21:.25,22:.65,23:1.2,24:.65,25:.35,26:.6,27:.6,28:.15,29:2.8,30:1.2,31:1.2,32:1.2,33:.12,34:.65,35:.85,36:1.5,37:.12,38:.12,39:.12,40:.12,41:1.4,42:1.4,43:1.4,44:1.4,101:1.2},a9=class{constructor(e){this.scene=e,this.isMining=!1,this.progress=0,this.targetKey=``,this.lastStage=-1;let t=document.createElement(`canvas`);t.width=160,t.height=16;let n=t.getContext(`2d`);for(let e=0;e<10;e++){let t=e*16;n.strokeStyle=`rgba(0, 0, 0, 0.78)`,n.lineWidth=1.2;let r=(e+1)*3;for(let i=0;i<r;i++){let r=e*31+i*17,a=t+r*7%14+1,o=r*13%14+1,s=t+(r+5)*11%14+1,c=(r+3)*19%14+1;n.beginPath(),n.moveTo(a,o),n.lineTo(s,c),n.stroke()}}this.crackTex=new og(t),this.crackTex.magFilter=F,this.crackTex.minFilter=F,this.crackTex.repeat.set(.1,1);let r=new ug(1.006,1.006,1.006),i=new q({map:this.crackTex,transparent:!0,depthWrite:!1});this.crackMesh=new J(r,i),this.crackMesh.visible=!1,e.add(this.crackMesh)}reset(){this.progress=0,this.targetKey=``,this.lastStage=-1,this.crackMesh.visible=!1}update(e,t,n,r,i){if(!this.isMining||!t.hit){this.reset();return}if(n===`creative`){this.reset(),r(t);return}let a=i9[t.blockId]??1.2;if(!Number.isFinite(a)){this.reset();return}let o=`${t.x},${t.y},${t.z}`;o!==this.targetKey&&(this.progress=0,this.targetKey=o),this.progress+=e/a,i?.();let s=Math.min(9,Math.floor(this.progress*10));s!==this.lastStage&&(this.lastStage=s,this.crackTex.offset.x=s*.1),this.crackMesh.position.set(t.x+.5,t.y+.5,t.z+.5),this.crackMesh.visible=!0,this.progress>=1&&(this.reset(),r(t))}},o9=class{constructor(){this.dbName=`ChromebookVoxelDB`,this.storeName=`worlds`,this.db=null}async init(){return this.db?this.db:new Promise((e,t)=>{let n=indexedDB.open(this.dbName,1);n.onupgradeneeded=e=>{let t=e.target.result;t.objectStoreNames.contains(this.storeName)||t.createObjectStore(this.storeName,{keyPath:`id`})},n.onsuccess=t=>{this.db=t.target.result,e(this.db)},n.onerror=e=>t(e.target.error)})}async listWorlds(){return await this.init(),new Promise(e=>{let t=this.db.transaction(this.storeName,`readonly`).objectStore(this.storeName).getAll();t.onsuccess=()=>{let n=t.result||[];n.sort((e,t)=>t.lastPlayed-e.lastPlayed),e(n)},t.onerror=()=>e([])})}async loadWorld(e){return await this.init(),new Promise(t=>{let n=this.db.transaction(this.storeName,`readonly`).objectStore(this.storeName).get(e);n.onsuccess=()=>t(n.result||null),n.onerror=()=>t(null)})}async saveWorld(e){return await this.init(),e.lastPlayed=Date.now(),new Promise((t,n)=>{let r=this.db.transaction(this.storeName,`readwrite`).objectStore(this.storeName).put(e);r.onsuccess=()=>t(!0),r.onerror=e=>n(e.target.error)})}async deleteWorld(e){return await this.init(),new Promise(t=>{let n=this.db.transaction(this.storeName,`readwrite`);n.objectStore(this.storeName).delete(e),n.oncomplete=()=>t(!0)})}},s9=class{constructor(e,t){this.saveManager=e,this.callbacks=t,this.selectedWorldId=null,this.injectUI(),this.bindEvents()}injectUI(){let e=document.createElement(`style`);e.textContent=`
      .mc-screen {
        position: fixed;
        inset: 0;
        z-index: 2000;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-family: monospace;
        color: #fff;
        background-color: #261a12;
        background-image:
          linear-gradient(rgba(0,0,0,0.58), rgba(0,0,0,0.58)),
          repeating-conic-gradient(#3b281c 0% 25%, #2e1f15 0% 50%);
        background-size: 32px 32px;
      }
      .mc-screen.hidden { display: none; }
      .mc-logo-wrap { position: relative; margin-bottom: 36px; text-align: center; }
      .mc-logo {
        font-size: 46px;
        font-weight: bold;
        letter-spacing: 3px;
        color: #d8d8d8;
        text-shadow: 0 4px 0 #3f3f3f, 0 7px 0 #1a1a1a;
      }
      .mc-splash {
        position: absolute;
        right: -24px;
        bottom: -14px;
        color: #ffff55;
        font-size: 14px;
        font-weight: bold;
        text-shadow: 2px 2px 0 #3f3f00;
        transform: rotate(-14deg);
        animation: mcPulse 1.1s infinite alternate ease-in-out;
      }
      @keyframes mcPulse {
        from { transform: rotate(-14deg) scale(0.95); }
        to { transform: rotate(-14deg) scale(1.06); }
      }
      .mc-btn {
        width: 320px;
        padding: 12px;
        margin: 6px 0;
        background: #6e6e6e;
        border: 2px solid #000;
        box-shadow: inset 2px 2px 0 #a8a8a8, inset -2px -2px 0 #424242;
        color: #fff;
        font-family: monospace;
        font-size: 15px;
        font-weight: bold;
        text-shadow: 2px 2px 0 #222;
        cursor: pointer;
      }
      .mc-btn:hover:not(:disabled) {
        background: #7b88a8;
        box-shadow: inset 2px 2px 0 #bdc6de, inset -2px -2px 0 #4a546e;
      }
      .mc-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .mc-btn-sm { width: 154px; padding: 9px; font-size: 13px; }
      .mc-world-list {
        width: 440px;
        max-width: 90vw;
        height: 230px;
        overflow-y: auto;
        background: rgba(0, 0, 0, 0.65);
        border: 2px solid #555;
        padding: 8px;
        margin-bottom: 14px;
      }
      .mc-world-item {
        padding: 10px;
        border: 2px solid transparent;
        cursor: pointer;
        margin-bottom: 6px;
        background: rgba(255, 255, 255, 0.04);
      }
      .mc-world-item.selected {
        border-color: #fff;
        background: rgba(255, 255, 255, 0.14);
      }
      .mc-world-name { font-size: 15px; font-weight: bold; color: #fff; }
      .mc-world-meta { font-size: 12px; color: #aaa; margin-top: 3px; }
      .mc-row { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
      .mc-input-box {
        width: 310px;
        padding: 10px;
        margin: 6px 0 12px;
        background: #000;
        border: 2px solid #888;
        color: #fff;
        font-family: monospace;
        font-size: 14px;
      }
      .mc-death-screen {
        position: fixed;
        inset: 0;
        z-index: 2100;
        background: rgba(130, 12, 12, 0.68);
        display: none;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-family: monospace;
        color: #fff;
      }
      .mc-death-screen.visible { display: flex; }
      .mc-death-title {
        font-size: 46px;
        font-weight: bold;
        text-shadow: 3px 3px 0 #3a0000;
        margin-bottom: 10px;
      }
    `,document.head.appendChild(e),this.titleScreen=document.createElement(`div`),this.titleScreen.className=`mc-screen`,this.titleScreen.innerHTML=`
      <div class="mc-logo-wrap">
        <div class="mc-logo">VOXELCRAFT</div>
        <div class="mc-splash">Chromebook Edition!</div>
      </div>
      <button class="mc-btn" id="btnSingleplayer">Singleplayer</button>
      <button class="mc-btn" id="btnTitleMultiplayer">Multiplayer (Join / Host Room)</button>
      <button class="mc-btn" id="btnTitleOptions">Options...</button>
    `,this.worldSelectScreen=document.createElement(`div`),this.worldSelectScreen.className=`mc-screen hidden`,this.worldSelectScreen.innerHTML=`
      <h2 style="margin-bottom:12px">Select World</h2>
      <div class="mc-world-list" id="mcWorldList"></div>
      <div class="mc-row">
        <button class="mc-btn mc-btn-sm" id="btnPlayWorld" disabled>Play Selected</button>
        <button class="mc-btn mc-btn-sm" id="btnNewWorldScreen">Create New World</button>
      </div>
      <div class="mc-row">
        <button class="mc-btn mc-btn-sm" id="btnDeleteWorld" disabled>Delete</button>
        <button class="mc-btn mc-btn-sm" id="btnBackToTitle">Cancel</button>
      </div>
    `,this.createWorldScreen=document.createElement(`div`),this.createWorldScreen.className=`mc-screen hidden`,this.createWorldScreen.innerHTML=`
      <h2 style="margin-bottom:14px">Create New World</h2>
      <div style="font-size:12px;color:#bbb">World Name</div>
      <input type="text" class="mc-input-box" id="newWorldName" value="New World" maxlength="28" />
      <div style="font-size:12px;color:#bbb">Seed (Leave blank for random)</div>
      <input type="text" class="mc-input-box" id="newWorldSeed" placeholder="e.g. 1337" maxlength="16" />
      <button class="mc-btn" id="btnToggleCreateMode">Game Mode: Survival</button>
      <div class="mc-row" style="margin-top:12px">
        <button class="mc-btn mc-btn-sm" id="btnConfirmCreate">Create World</button>
        <button class="mc-btn mc-btn-sm" id="btnCancelCreate">Cancel</button>
      </div>
    `,this.deathScreen=document.createElement(`div`),this.deathScreen.className=`mc-death-screen`,this.deathScreen.innerHTML=`
      <div class="mc-death-title">You Died!</div>
      <div style="margin-bottom:28px;font-size:15px;text-shadow:1px 1px 0 #000" id="mcDeathScore">Score: 0</div>
      <button class="mc-btn" id="btnRespawn">Respawn</button>
      <button class="mc-btn" id="btnDeathTitle">Title Screen</button>
    `,document.body.appendChild(this.titleScreen),document.body.appendChild(this.worldSelectScreen),document.body.appendChild(this.createWorldScreen),document.body.appendChild(this.deathScreen);let t=document.getElementById(`optionsModal`);if(t){let e=document.createElement(`button`);e.className=`resume-button`,e.style.background=`#555`,e.style.marginTop=`8px`,e.textContent=`Save & Quit to Title`,e.addEventListener(`click`,()=>this.callbacks.onSaveAndQuit?.()),t.appendChild(e)}}bindEvents(){let e=`survival`;document.getElementById(`btnSingleplayer`).addEventListener(`click`,async()=>{this.titleScreen.classList.add(`hidden`),this.worldSelectScreen.classList.remove(`hidden`),await this.refreshWorldList()}),document.getElementById(`btnTitleMultiplayer`).addEventListener(`click`,()=>{this.callbacks.onOpenMultiplayer?.()}),document.getElementById(`btnTitleOptions`).addEventListener(`click`,()=>{this.callbacks.onOpenOptions?.()}),document.getElementById(`btnBackToTitle`).addEventListener(`click`,()=>{this.worldSelectScreen.classList.add(`hidden`),this.titleScreen.classList.remove(`hidden`)}),document.getElementById(`btnNewWorldScreen`).addEventListener(`click`,()=>{this.worldSelectScreen.classList.add(`hidden`),this.createWorldScreen.classList.remove(`hidden`)}),document.getElementById(`btnCancelCreate`).addEventListener(`click`,()=>{this.createWorldScreen.classList.add(`hidden`),this.worldSelectScreen.classList.remove(`hidden`)});let t=document.getElementById(`btnToggleCreateMode`);t.addEventListener(`click`,()=>{e=e===`survival`?`creative`:`survival`,t.textContent=`Game Mode: ${e.charAt(0).toUpperCase()+e.slice(1)}`}),document.getElementById(`btnConfirmCreate`).addEventListener(`click`,async()=>{let t=document.getElementById(`newWorldName`).value.trim()||`New World`,n=document.getElementById(`newWorldSeed`).value.trim(),r=n?parseInt(n,10)||n.split(``).reduce((e,t)=>e+t.charCodeAt(0),0):Math.floor(Math.random()*999999),i={id:`world_`+Date.now(),name:t,seed:r,gamemode:e,lastPlayed:Date.now(),player:null,hotbar:null,modifiedChunks:{}};await this.saveManager.saveWorld(i),this.createWorldScreen.classList.add(`hidden`),this.callbacks.onStartWorld?.(i)}),document.getElementById(`btnPlayWorld`).addEventListener(`click`,async()=>{if(!this.selectedWorldId)return;let e=await this.saveManager.loadWorld(this.selectedWorldId);e&&(this.worldSelectScreen.classList.add(`hidden`),this.callbacks.onStartWorld?.(e))}),document.getElementById(`btnDeleteWorld`).addEventListener(`click`,async()=>{this.selectedWorldId&&(await this.saveManager.deleteWorld(this.selectedWorldId),this.selectedWorldId=null,await this.refreshWorldList())}),document.getElementById(`btnRespawn`).addEventListener(`click`,()=>{this.deathScreen.classList.remove(`visible`),this.callbacks.onRespawn?.()}),document.getElementById(`btnDeathTitle`).addEventListener(`click`,()=>{this.deathScreen.classList.remove(`visible`),this.callbacks.onSaveAndQuit?.()})}async refreshWorldList(){let e=document.getElementById(`mcWorldList`),t=await this.saveManager.listWorlds();e.innerHTML=``,t.length===0&&(e.innerHTML=`<div style="padding:20px;text-align:center;color:#888">No saved worlds yet. Click "Create New World"!</div>`),t.forEach(t=>{let n=document.createElement(`div`);n.className=`mc-world-item ${t.id===this.selectedWorldId?`selected`:``}`;let r=new Date(t.lastPlayed).toLocaleString();n.innerHTML=`
        <div class="mc-world-name">${t.name}</div>
        <div class="mc-world-meta">${t.gamemode.toUpperCase()} | Seed: ${t.seed} | ${r}</div>
      `,n.addEventListener(`click`,()=>{this.selectedWorldId=t.id,document.getElementById(`btnPlayWorld`).disabled=!1,document.getElementById(`btnDeleteWorld`).disabled=!1;for(let t of e.children)t.classList.remove(`selected`);n.classList.add(`selected`)}),e.appendChild(n)})}showDeathScreen(e){document.pointerLockElement&&document.exitPointerLock(),document.getElementById(`mcDeathScore`).textContent=`Score: ${e*100}`,this.deathScreen.classList.add(`visible`)}showTitleScreen(){document.pointerLockElement&&document.exitPointerLock(),this.titleScreen.classList.remove(`hidden`)}hideAllMenus(){this.titleScreen.classList.add(`hidden`),this.worldSelectScreen.classList.add(`hidden`),this.createWorldScreen.classList.add(`hidden`),this.deathScreen.classList.remove(`visible`)}};function c9(){let e=`VOX-`;for(let t=0;t<4;t++)e+=`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`[Math.floor(Math.random()*32)];return e}var l9=class{constructor(e={}){this.callbacks=e,this.isOpen=!1,this.injectUI(),this.bindEvents()}injectUI(){let e=document.createElement(`style`);e.textContent=`
      .mc-mp-btn {
        position: fixed;
        top: 12px;
        right: 12px;
        z-index: 1500;
        background: #4a6b48;
        color: #fff;
        border: 2px solid #000;
        box-shadow: inset 2px 2px 0 #7da879, inset -2px -2px 0 #293d28;
        font-family: monospace;
        font-size: 12px;
        font-weight: bold;
        padding: 6px 10px;
        cursor: pointer;
      }
      .mc-mp-btn:hover { background: #5a8257; }
      .mc-mp-modal {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 390px;
        max-width: 92vw;
        background: #c6c6c6;
        border: 3px solid #000;
        box-shadow: inset 3px 3px 0 #fff, inset -3px -3px 0 #555;
        padding: 14px;
        z-index: 2200;
        font-family: monospace;
        color: #222;
        display: none;
      }
      .mc-mp-modal.open { display: block; }
      .mc-mp-row { margin-bottom: 10px; }
      .mc-mp-label { display: block; font-size: 12px; font-weight: bold; margin-bottom: 4px; }
      .mc-mp-input {
        width: 100%;
        box-sizing: border-box;
        padding: 6px 8px;
        font-family: monospace;
        font-size: 13px;
        border: 2px solid #373737;
        background: #fff;
        color: #111;
      }
      .mc-mp-actions { display: flex; gap: 8px; flex-wrap: wrap; }
      .mc-mp-action-btn {
        padding: 7px 10px;
        font-family: monospace;
        font-size: 12px;
        font-weight: bold;
        cursor: pointer;
        border: 2px solid #000;
        background: #8b8b8b;
        color: #fff;
        text-shadow: 1px 1px 0 #000;
      }
      .mc-mp-action-btn.primary { background: #4a6b48; }
      .mc-mp-status {
        margin-top: 10px;
        font-size: 12px;
        background: #222;
        color: #eee;
        padding: 6px 8px;
        word-break: break-word;
      }
    `,document.head.appendChild(e);let t=localStorage.getItem(`voxelcraftx_relay_url`)||`ws://localhost:8080`,n=localStorage.getItem(`voxelcraftx_username`)||`Player_${Math.floor(100+Math.random()*900)}`;this.toggleBtn=document.createElement(`button`),this.toggleBtn.className=`mc-mp-btn`,this.toggleBtn.textContent=`Multiplayer`,document.body.appendChild(this.toggleBtn),this.modal=document.createElement(`div`),this.modal.className=`mc-mp-modal`,this.modal.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <strong style="font-size:15px">Multiplayer Room Code</strong>
        <button id="mpCloseBtn" style="cursor:pointer;font-family:monospace;padding:2px 7px">X</button>
      </div>
      <div class="mc-mp-row">
        <label class="mc-mp-label" for="mpRelayUrl">Relay Server (ws:// or wss://)</label>
        <input id="mpRelayUrl" class="mc-mp-input" type="text" value="${t}" />
      </div>
      <div class="mc-mp-row">
        <label class="mc-mp-label" for="mpUsername">Username</label>
        <input id="mpUsername" class="mc-mp-input" type="text" maxlength="16" value="${n}" />
      </div>
      <div class="mc-mp-row">
        <label class="mc-mp-label" for="mpRoomCode">Join Code</label>
        <div style="display:flex;gap:6px">
          <input id="mpRoomCode" class="mc-mp-input" type="text" maxlength="16" placeholder="e.g. VOX-4829" style="text-transform:uppercase" />
          <button id="mpGenCodeBtn" class="mc-mp-action-btn" type="button">New Code</button>
        </div>
      </div>
      <div class="mc-mp-actions">
        <button id="mpHostBtn" class="mc-mp-action-btn primary" type="button">Host World</button>
        <button id="mpJoinBtn" class="mc-mp-action-btn primary" type="button">Join Code</button>
        <button id="mpLeaveBtn" class="mc-mp-action-btn" type="button">Disconnect</button>
      </div>
      <div id="mpStatusBox" class="mc-mp-status">Status: Offline</div>
    `,document.body.appendChild(this.modal),this.urlInput=this.modal.querySelector(`#mpRelayUrl`),this.nameInput=this.modal.querySelector(`#mpUsername`),this.codeInput=this.modal.querySelector(`#mpRoomCode`),this.statusBox=this.modal.querySelector(`#mpStatusBox`)}setStatus(e){this.statusBox.textContent=`Status: ${e}`}open(){this.isOpen=!0,this.modal.classList.add(`open`),document.pointerLockElement&&document.exitPointerLock(),this.callbacks.onOpenChange?.(!0)}close(){this.isOpen=!1,this.modal.classList.remove(`open`),this.callbacks.onOpenChange?.(!1)}getFormValues(){let e=this.urlInput.value.trim(),t=(this.nameInput.value.trim()||`Player`).slice(0,16),n=(this.codeInput.value.trim()||c9()).toUpperCase();return localStorage.setItem(`voxelcraftx_relay_url`,e),localStorage.setItem(`voxelcraftx_username`,t),{url:e,name:t,room:n}}bindEvents(){this.toggleBtn.addEventListener(`click`,()=>{this.isOpen?this.close():this.open()}),this.modal.querySelector(`#mpCloseBtn`).addEventListener(`click`,()=>this.close()),this.modal.querySelector(`#mpGenCodeBtn`).addEventListener(`click`,()=>{this.codeInput.value=c9()}),this.modal.querySelector(`#mpHostBtn`).addEventListener(`click`,()=>{this.codeInput.value.trim()||(this.codeInput.value=c9());let e=this.getFormValues();this.callbacks.onHost?.(e),this.close()}),this.modal.querySelector(`#mpJoinBtn`).addEventListener(`click`,()=>{let e=this.getFormValues();this.callbacks.onJoin?.(e),this.close()}),this.modal.querySelector(`#mpLeaveBtn`).addEventListener(`click`,()=>{this.callbacks.onDisconnect?.()})}};function u9(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new og(r);return i.magFilter=F,i.minFilter=F,i.colorSpace=ni,i}var d9=class{constructor(e,t=`Player`){this.atlas=e,this.username=t,this.root=new lc,this.bodyGroup=new lc,this.root.add(this.bodyGroup);let n=new ug(.5,.5,.5),r=new ug(.5,.75,.25),i=new ug(.25,.75,.25),a=new ug(.26,.26,.26),o=function(){let e=u9(8,8,e=>{for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.fillStyle=(n+t)%3==0?`#2e1c0f`:`#3d2614`,e.fillRect(n,t,1,1)}),t=u9(8,8,e=>{e.fillStyle=`#b87d56`,e.fillRect(0,0,8,8),e.fillStyle=`#382212`,e.fillRect(0,0,8,2),e.fillRect(0,2,1,2),e.fillRect(7,2,1,2),e.fillStyle=`#ffffff`,e.fillRect(1,4,1,1),e.fillRect(6,4,1,1),e.fillStyle=`#3c349c`,e.fillRect(2,4,1,1),e.fillRect(5,4,1,1),e.fillStyle=`#8f5938`,e.fillRect(3,5,2,1),e.fillStyle=`#5c3720`,e.fillRect(2,6,4,2),e.fillStyle=`#9e6440`,e.fillRect(3,6,2,1)}),n=u9(8,8,e=>{e.fillStyle=`#b87d56`,e.fillRect(0,0,8,8),e.fillStyle=`#382212`,e.fillRect(0,0,8,3),e.fillRect(0,3,3,2)}),r=u9(8,12,e=>{for(let t=0;t<12;t++)for(let n=0;n<8;n++)e.fillStyle=(n+t)%3==0?`#009696`:`#00a8a8`,e.fillRect(n,t,1,1);e.fillStyle=`#b87d56`,e.fillRect(3,0,2,2),e.fillStyle=`#96613e`,e.fillRect(2,0,1,1),e.fillRect(5,0,1,1),e.fillStyle=`#007d7d`,e.fillRect(0,11,8,1)}),i=u9(8,12,e=>{for(let t=0;t<12;t++)for(let n=0;n<8;n++)e.fillStyle=(n+t)%3==0?`#009494`:`#00a6a6`,e.fillRect(n,t,1,1)}),a=u9(4,12,e=>{for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillStyle=t===3?`#008a8a`:`#00a8a8`,e.fillRect(n,t,1,1);for(let t=4;t<12;t++)for(let n=0;n<4;n++)e.fillStyle=(n+t)%2==0?`#b87d56`:`#a86f49`,e.fillRect(n,t,1,1)}),o=u9(4,12,e=>{for(let t=0;t<10;t++)for(let n=0;n<4;n++)e.fillStyle=(n+t)%3==0?`#2c2980`:`#38349c`,e.fillRect(n,t,1,1);for(let t=10;t<12;t++)for(let n=0;n<4;n++)e.fillStyle=t===10?`#5c5c5c`:`#454545`,e.fillRect(n,t,1,1)}),s=new q({map:n}),c=new q({map:e}),l=[s,s,c,new q({color:0xa66d48}),c,new q({map:t})],u=new q({map:i});return{headMats:l,torsoMats:[u,u,u,u,u,new q({map:r})],armMat:new q({map:a}),legMat:new q({map:o})}}();this.headMats=o.headMats,this.torsoMats=o.torsoMats,this.armMat=o.armMat,this.legMat=o.legMat,this.hurtMat=new q({color:0xff4444}),this.headPivot=new lc,this.headPivot.position.set(0,1.5,0),this.headMesh=new J(n,this.headMats),this.headMesh.position.set(0,.25,0),this.headPivot.add(this.headMesh),this.bodyGroup.add(this.headPivot),this.torsoMesh=new J(r,this.torsoMats),this.torsoMesh.position.set(0,1.125,0),this.bodyGroup.add(this.torsoMesh),this.leftArmPivot=new lc,this.leftArmPivot.position.set(.375,1.45,0),this.leftArmMesh=new J(i,this.armMat),this.leftArmMesh.position.set(0,-.325,0),this.leftArmPivot.add(this.leftArmMesh),this.bodyGroup.add(this.leftArmPivot),this.rightArmPivot=new lc,this.rightArmPivot.position.set(-.375,1.45,0),this.rightArmMesh=new J(i,this.armMat),this.rightArmMesh.position.set(0,-.325,0),this.rightArmPivot.add(this.rightArmMesh),this.heldBlockMat=new q({map:e?.texture||null,color:0xffffff,alphaTest:.5}),this.heldBlockMesh=new J(a,this.heldBlockMat),this.heldBlockMesh.position.set(0,-.62,-.14),this.heldBlockMesh.visible=!1,this.rightArmPivot.add(this.heldBlockMesh),this.bodyGroup.add(this.rightArmPivot),this.leftLegPivot=new lc,this.leftLegPivot.position.set(.125,.75,0),this.leftLegMesh=new J(i,this.legMat),this.leftLegMesh.position.set(0,-.375,0),this.leftLegPivot.add(this.leftLegMesh),this.bodyGroup.add(this.leftLegPivot),this.rightLegPivot=new lc,this.rightLegPivot.position.set(-.125,.75,0),this.rightLegMesh=new J(i,this.legMat),this.rightLegMesh.position.set(0,-.375,0),this.rightLegPivot.add(this.rightLegMesh),this.bodyGroup.add(this.rightLegPivot),this.nameTag=function(e){let t=document.createElement(`canvas`);t.width=256,t.height=48;let n=t.getContext(`2d`);n.font=`bold 22px monospace`,n.textAlign=`center`,n.textBaseline=`middle`;let r=n.measureText(e),i=Math.min(244,Math.max(64,r.width+28)),a=(256-i)/2;n.fillStyle=`rgba(0, 0, 0, 0.55)`,n.fillRect(a,8,i,32),n.fillStyle=`#ffffff`,n.fillText(e,128,25,i-12);let o=new og(t);o.magFilter=F,o.minFilter=F;let s=new ap(new lf({map:o,transparent:!0,depthTest:!0,depthWrite:!1}));return s.scale.set(1.2,.23,1),s}(t),this.nameTag.position.set(0,2.28,0),this.root.add(this.nameTag),this.walkPhase=0,this.swingTimer=0,this.isSwinging=!1,this.hurtTimer=0,this.heldBlockId=0}setHeldBlock(e){if(e===this.heldBlockId)return;if(this.heldBlockId=e,!e||e<=0||!this.atlas){this.heldBlockMesh.visible=!1;return}let t={1:1,2:2,3:3,4:4,5:5,6:7,8:9,9:10,10:11,11:12,13:13,14:16,15:17,16:18,17:19,18:20,19:21,20:22,21:23,22:25,23:26,24:27,25:28,26:29,29:32,30:33,31:34,32:35,35:38,36:39,101:17}[e];if(t===void 0){this.heldBlockMesh.visible=!1;return}let n=t%this.atlas.cols,r=Math.floor(t/this.atlas.cols),i=this.heldBlockMesh.geometry.attributes.uv,a=n/this.atlas.cols+.0015,o=(n+1)/this.atlas.cols-.0015,s=1-(r+1)/this.atlas.rows+.006,c=1-r/this.atlas.rows-.006;for(let e=0;e<6;e++){let t=e*4;i.setXY(t+0,a,c),i.setXY(t+1,o,c),i.setXY(t+2,a,s),i.setXY(t+3,o,s)}i.needsUpdate=!0,this.heldBlockMesh.visible=!0}triggerSwing(){this.isSwinging=!0,this.swingTimer=0}triggerHurt(e=.5){this.hurtTimer=e,this.applyHurtVisual(!0)}applyHurtVisual(e){this.headMesh.material=e?this.hurtMat:this.headMats,this.torsoMesh.material=e?this.hurtMat:this.torsoMats,this.leftArmMesh.material=e?this.hurtMat:this.armMat,this.rightArmMesh.material=e?this.hurtMat:this.armMat,this.leftLegMesh.material=e?this.hurtMat:this.legMat,this.rightLegMesh.material=e?this.hurtMat:this.legMat}update(e,t,n,r,i,a){if(this.root.rotation.y=t,this.headPivot.rotation.x=n,this.hurtTimer>0&&(this.hurtTimer=Math.max(0,this.hurtTimer-e),this.hurtTimer===0&&this.applyHurtVisual(!1)),!a&&i&&r>.35){this.walkPhase+=e*Math.min(r*2.2,16);let t=Math.sin(this.walkPhase)*.65;this.leftLegPivot.rotation.x=t,this.rightLegPivot.rotation.x=-t,this.leftArmPivot.rotation.x=-t*.75,this.isSwinging||(this.rightArmPivot.rotation.x=t*.75)}else this.leftLegPivot.rotation.x=0,this.rightLegPivot.rotation.x=0,this.leftArmPivot.rotation.x=a?.25:0,this.isSwinging||(this.rightArmPivot.rotation.x=a?-.25:0);if(this.isSwinging){if(this.swingTimer+=e*4.5,this.swingTimer>=1)this.isSwinging=!1,this.swingTimer=0,this.rightArmPivot.rotation.x=0;else{let e=Math.sin(this.swingTimer*Math.PI);this.rightArmPivot.rotation.x=-e*1.35}}}dispose(){this.nameTag?.material?.map&&this.nameTag.material.map.dispose(),this.nameTag?.material&&this.nameTag.material.dispose(),this.heldBlockMat&&this.heldBlockMat.dispose()}},f9=class{constructor(e,t,n={}){this.scene=e,this.atlas=t,this.callbacks=n,this.socket=null,this.connected=!1,this.playerId=null,this.username=`Player`,this.room=`default`,this.peers=new Map,this.sendAccum=0,this.sendInterval=.05,this.hitCooldown=0,this.rayOrigin=new W,this.rayDir=new W}connect(e,{username:t=`Player`,room:n=`default`,seed:r=null}={}){this.disconnect(),this.username=(t||`Player`).slice(0,16),this.room=n||`default`,this.socket=new WebSocket(e),this.socket.addEventListener(`open`,()=>{this.connected=!0;let e={type:`join`,name:this.username,room:this.room};typeof r==`number`&&(e.seed=r),this.send(e),this.callbacks.onStatus?.(`Connected to ${this.room}`)}),this.socket.addEventListener(`message`,e=>{let t;try{t=JSON.parse(e.data)}catch{return}this.handleMessage(t)}),this.socket.addEventListener(`close`,()=>{let e=this.connected;this.connected=!1,this.playerId=null,this.clearPeers(),e&&this.callbacks.onStatus?.(`Disconnected from server`)}),this.socket.addEventListener(`error`,()=>{this.callbacks.onStatus?.(`WebSocket connection error`)})}disconnect(){this.socket&&=(this.socket.close(),null),this.connected=!1,this.playerId=null,this.clearPeers()}clearPeers(){for(let e of this.peers.values())this.scene.remove(e.rig.root),e.rig.dispose();this.peers.clear()}send(e){this.socket&&this.socket.readyState===WebSocket.OPEN&&this.socket.send(JSON.stringify(e))}addOrUpdatePeer(e){if(!e.id||e.id===this.playerId)return;let t=this.peers.get(e.id);if(t)e.name&&(t.name=e.name),typeof e.x==`number`&&(t.targetX=e.x),typeof e.y==`number`&&(t.targetY=e.y),typeof e.z==`number`&&(t.targetZ=e.z),typeof e.vx==`number`&&(t.vx=e.vx),typeof e.vz==`number`&&(t.vz=e.vz),typeof e.yaw==`number`&&(t.targetYaw=e.yaw),typeof e.pitch==`number`&&(t.targetPitch=e.pitch),typeof e.grounded==`boolean`&&(t.grounded=e.grounded),typeof e.flyMode==`boolean`&&(t.flyMode=e.flyMode),typeof e.heldBlockId==`number`&&(t.heldBlockId=e.heldBlockId,t.rig.setHeldBlock(e.heldBlockId)),e.swinging&&t.rig.triggerSwing();else{let n=new d9(this.atlas,e.name||`Player_${e.id.slice(0,4)}`),r=e.x??8,i=e.y??36,a=e.z??8;n.root.position.set(r,i,a),this.scene.add(n.root),t={id:e.id,name:e.name||`Player_${e.id.slice(0,4)}`,rig:n,x:r,y:i,z:a,vx:e.vx??0,vz:e.vz??0,yaw:e.yaw??0,pitch:e.pitch??0,grounded:e.grounded??!0,flyMode:e.flyMode??!1,heldBlockId:e.heldBlockId??0,targetX:r,targetY:i,targetZ:a,targetYaw:e.yaw??0,targetPitch:e.pitch??0},this.peers.set(e.id,t),this.callbacks.onPeerJoin?.(t.name)}}removePeer(e){let t=this.peers.get(e);t&&(this.scene.remove(t.rig.root),t.rig.dispose(),this.peers.delete(e),this.callbacks.onPeerLeave?.(t.name))}handleMessage(e){switch(e.type){case`welcome`:if(this.playerId=e.id,typeof e.seed==`number`&&this.callbacks.onWorldSeed?.(e.seed),Array.isArray(e.peers))for(let t of e.peers)this.addOrUpdatePeer(t);break;case`peer_join`:e.peer&&this.addOrUpdatePeer(e.peer);break;case`peer_leave`:e.id&&this.removePeer(e.id);break;case`state`:e.id&&e.id!==this.playerId&&this.addOrUpdatePeer({...e,id:e.id});break;case`block`:typeof e.x==`number`&&typeof e.y==`number`&&typeof e.z==`number`&&typeof e.id==`number`&&this.callbacks.onRemoteBlock?.(e.x,e.y,e.z,e.id);break;case`hit`:e.targetId===this.playerId?this.callbacks.onLocalHit?.(e.damage||2,e.attackerId):e.targetId&&this.peers.has(e.targetId)&&this.peers.get(e.targetId).rig.triggerHurt(.5);break;case`chat`:e.text&&this.callbacks.onChat?.(e.sender||`Player`,e.text)}}sendBlockChange(e,t,n,r){this.connected&&this.send({type:`block`,x:e,y:t,z:n,id:r})}sendChat(e){this.connected&&e&&this.send({type:`chat`,text:e})}tryHitPeer(e,t=2){if(!this.connected||this.hitCooldown>0||this.peers.size===0)return!1;e.getWorldPosition(this.rayOrigin),e.getWorldDirection(this.rayDir);let n=null,r=4.2;for(let e of this.peers.values()){let t=e.rig.root.position.x,i=e.rig.root.position.y+.95,a=e.rig.root.position.z,o=t-this.rayOrigin.x,s=i-this.rayOrigin.y,c=a-this.rayOrigin.z,l=o*this.rayDir.x+s*this.rayDir.y+c*this.rayDir.z;l<0||l>r||o*o+s*s+c*c-l*l<.45&&(r=l,n=e)}return n?(this.hitCooldown=.5,n.rig.triggerHurt(.5),this.send({type:`hit`,targetId:n.id,damage:t}),!0):!1}update(e,t,n,r=!1){this.hitCooldown>0&&(this.hitCooldown=Math.max(0,this.hitCooldown-e));let i=1-Math.exp(-14*e);for(let t of this.peers.values()){t.x+=(t.targetX-t.x)*i,t.y+=(t.targetY-t.y)*i,t.z+=(t.targetZ-t.z)*i;let n=t.targetYaw-t.yaw;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;t.yaw+=n*i,t.pitch+=(t.targetPitch-t.pitch)*i,t.rig.root.position.set(t.x,t.y,t.z);let r=Math.hypot(t.vx,t.vz);t.rig.update(e,t.yaw,t.pitch,r,t.grounded,t.flyMode)}this.connected&&(this.sendAccum+=e,r||this.sendAccum>=this.sendInterval)&&(this.sendAccum=0,this.send({type:`state`,name:this.username,x:Number(t.position.x.toFixed(3)),y:Number(t.position.y.toFixed(3)),z:Number(t.position.z.toFixed(3)),vx:Number(t.velocity.x.toFixed(2)),vz:Number(t.velocity.z.toFixed(2)),yaw:Number(t.yaw.toFixed(3)),pitch:Number(t.pitch.toFixed(3)),grounded:!!t.grounded,flyMode:!!t.flyMode,heldBlockId:n||0,swinging:!!r}))}},p9=12,m9={place:`KeyF`},h9=function(){try{let e=JSON.parse(localStorage.getItem(`microblock_keybinds_v1`)||`{}`);return{...m9,...e}}catch{return{...m9}}}();function g9(e=!0){if(!oS||Q.menuOpen)return;let t=pS.hitResult;if(e&&t?.hit){if(t.blockId===p9){mC.open(!0);return}if(t.blockId===13){hC.open(t.x,t.y,t.z);return}if(t.blockId===36){gC.open(t.x,t.y,t.z);return}if(t.blockId>=41&&t.blockId<=44){let e=t.blockId===42||t.blockId===44,n=t.blockId===43||t.blockId===44,r=e?t.y-1:t.y;fS(t.x,r,t.z,n?41:43,!0),fS(t.x,r+1,t.z,n?42:44,!0),cS.playDoor(),_S.swing();return}}let n=$.getSelectedBlockId(),r=a[n];if(n>0&&r?.edible&&$.eat(r.hunger||2,r.saturation||1.2))Q.gamemode===`survival`&&$.consumeSelectedBlock(),cS.playPickup(),_S.swing();else if(t?.hit&&n>0&&r?.isBlock){let e=t.x+t.nx,r=t.y+t.ny,i=t.z+t.nz;if(uS(e,r,i)!==0)return;if(n===33){if(t.ny===-1||t.blockId===33||t.blockId>=37&&t.blockId<=40)return;let n=33;t.ny===0&&(t.nx===1?n=37:t.nx===-1?n=38:t.nz===1?n=39:t.nz===-1&&(n=40)),fS(e,r,i,n,!0),Q.gamemode===`survival`&&$.consumeSelectedBlock(),cS.playPlace(33),_S.swing();return}if(n===41){if(uS(e,r+1,i)!==0||Q.overlapsBlock(e,r,i)||Q.overlapsBlock(e,r+1,i))return;fS(e,r,i,41,!0),fS(e,r+1,i,42,!0),Q.gamemode===`survival`&&$.consumeSelectedBlock(),cS.playPlace(41),_S.swing();return}Q.overlapsBlock(e,r,i)||(fS(e,r,i,n,!0),Q.gamemode===`survival`&&$.consumeSelectedBlock(),cS.playPlace(n),_S.swing())}}var Z=new u5;Z.renderDistance>6&&Z.setRenderDistance(5);var _9=new el;_9.background=new K(8900331);var eS=new s0(Z.fov,window.innerWidth/window.innerHeight,.1,400);_9.add(eS);var tS=new i5({antialias:!0,powerPreference:`high-performance`});tS.setSize(window.innerWidth,window.innerHeight),tS.setPixelRatio(Math.min(window.devicePixelRatio,2)*Z.resolutionScale),document.body.appendChild(tS.domElement);var nS=new Map,rS=new Set,iS=new a5(1337),aS=null,oS=!1,sS=new r7,cS=new u7,lS=new o9;function uS(e,t,n){let r=t- -64;if(r<0||r>=192)return 0;let i=Math.floor(e/16),a=Math.floor(n/16),o=nS.get(`${i},${a}`);if(!o)return 1;let s=(e%16+16)%16,c=(n%16+16)%16;return o.data[s*192*16+r*16+c]}function dS(e,t,n){if(!n)return;let r={nxNeg:nS.get(`${e-1},${t}`)?.data||null,nxPos:nS.get(`${e+1},${t}`)?.data||null,nzNeg:nS.get(`${e},${t-1}`)?.data||null,nzPos:nS.get(`${e},${t+1}`)?.data||null},{opaqueGeo:i,waterGeo:a,tableTopGeo:o,tableSideGeo:s,hasWater:c,hasTableTop:l,hasTableSide:u}=sS.generateGeometries(n.data,e,t,uS,Z.aoEnabled,!0,Z.fancyLeaves,r);if(n.opaqueMesh)n.opaqueMesh.geometry.dispose(),n.waterMesh.geometry.dispose(),n.opaqueMesh.geometry=i,n.waterMesh.geometry=a,n.waterMesh.visible=c,n.tableTopMesh&&(n.tableTopMesh.geometry.dispose(),n.tableTopMesh.geometry=o,n.tableTopMesh.visible=l),n.tableSideMesh&&(n.tableSideMesh.geometry.dispose(),n.tableSideMesh.geometry=s,n.tableSideMesh.visible=u);else{let r=new J(i,sS.opaqueMaterial),d=new J(a,sS.waterMaterial),f=new J(o,sS.tableTopMaterial),p=new J(s,sS.tableSideMaterial);r.position.set(e*16,-64,t*16),d.position.set(e*16,-64,t*16),f.position.set(e*16,-64,t*16),p.position.set(e*16,-64,t*16),d.visible=c,f.visible=l,p.visible=u,_9.add(r),_9.add(d),_9.add(f),_9.add(p),n.opaqueMesh=r,n.waterMesh=d,n.tableTopMesh=f,n.tableSideMesh=p}n.dirty=!1}function fS(e,t,n,r,i=!0){let a=t- -64;if(a<1||a>=192)return;let o=Math.floor(e/16),s=Math.floor(n/16),c=`${o},${s}`,l=nS.get(c);if(!l)return;let u=(e%16+16)%16,d=(n%16+16)%16;l.data[u*192*16+a*16+d]=r,rS.add(c),dS(o,s,l),u===0&&dS(o-1,s,nS.get(`${o-1},${s}`)),u===15&&dS(o+1,s,nS.get(`${o+1},${s}`)),d===0&&dS(o,s-1,nS.get(`${o},${s-1}`)),d===15&&dS(o,s+1,nS.get(`${o},${s+1}`)),i&&dC!==void 0&&dC.sendBlockChange(e,t,n,r)}var Q=new i7(eS,tS.domElement,Z,uS),pS=new c7(_9,uS),mS=new l7(_9,sS.atlas,uS),hS=new s5(_9,uS),gS=new m7(_9,uS,{onPlayerHit:(e,t)=>{Q.gamemode===`survival`&&($.damage(e),cS.playHurt(),t&&(Q.velocity.x+=t.x,Q.velocity.y=Math.max(Q.velocity.y,t.y),Q.velocity.z+=t.z))},onArrowShoot:()=>cS.playBowShoot(),onCreeperFuse:()=>cS.playFuse(),onCreeperExplode:(e,t)=>function(e,t){cS.playExplosion();let n=Math.floor(e.x),r=Math.floor(e.y),i=Math.floor(e.z),a=Math.ceil(t),o=new Set;for(let e=-a;e<=a;e++)for(let s=-a;s<=a;s++)for(let c=-a;c<=a;c++){if(e*e+s*s+c*c>t*t)continue;let a=n+e,l=r+s,u=i+c,d=l- -64;if(d<1||d>=192)continue;let f=uS(a,l,u);if(f===0||f===7||f===8)continue;if(f===13)for(let e of hC.removeFurnace(a,l,u))for(let t=0;t<e.count;t++)mS.spawn(a,l,u,e.id);else if(f===36)for(let e of gC.removeChest(a,l,u))for(let t=0;t<e.count;t++)mS.spawn(a,l,u,e.id);else if(Math.random()<.35){let e=f===3?14:f>=37&&f<=40?33:f;mS.spawn(a,l,u,e)}let p=Math.floor(a/16),m=Math.floor(u/16),h=`${p},${m}`,g=nS.get(h);if(g){let e=(a%16+16)%16,t=(u%16+16)%16;g.data[e*192*16+d*16+t]=0,rS.add(h),o.add(h),e===0&&o.add(`${p-1},${m}`),e===15&&o.add(`${p+1},${m}`),t===0&&o.add(`${p},${m-1}`),t===15&&o.add(`${p},${m+1}`),dC!==void 0&&dC.sendBlockChange(a,l,u,0)}}for(let e of o){let[t,n]=e.split(`,`).map(Number);dS(t,n,nS.get(e))}let s=Q.position.x-e.x,c=Q.position.y+.9-e.y,l=Q.position.z-e.z,u=Math.hypot(s,c,l);if(u<6.8){let e=1-u/6.8,t=1/(u||.5);if(Q.velocity.x+=s*t*13*e,Q.velocity.y+=Math.max(4.5,(c*t+.6)*9*e),Q.velocity.z+=l*t*13*e,Q.gamemode===`survival`){let t=Math.max(2,Math.round(14*e));$.damage(t),cS.playHurt()}}}(e,t)}),_S=new g7(eS,sS.atlas),eC=new a9(_9),tC=new l5(_9);tC.mesh.visible=Z.cloudsEnabled,hS.enabled=Z.weatherEnabled;var nC=new c5(_9,{cycleDuration:1200,startTime:.18});function rC(e=0){let t=hS.update(e,Q.position),n=nC.update(e,Q.position,{fogEnabled:Z.fogEnabled,renderDistance:Z.renderDistance,eyesUnderwater:Q.eyesUnderwater,rainIntensity:t});return sS.opaqueMaterial.color.copy(n.terrainTint),sS.waterMaterial.color.copy(n.terrainTint),sS.tableTopMaterial.color.copy(n.terrainTint),sS.tableSideMaterial.color.copy(n.terrainTint),gS.setAmbientTint(n.terrainTint),n.daylight}function iC(){rC(0)}var $=new s7(Z,{onRenderDistanceChange:e=>{Z.setRenderDistance(e),iC()},onResolutionScaleChange:e=>{Z.setResolutionScale(e),tS.setPixelRatio(Math.min(window.devicePixelRatio,2)*Z.resolutionScale)},onFovChange:e=>{Z.setFov(e),eS.fov=Z.fov,eS.updateProjectionMatrix()},onFogToggle:e=>{Z.fogEnabled=e,Z.save(),iC()},onAoToggle:e=>{Z.aoEnabled=e,Z.save();for(let e of nS.values())e.dirty=!0},onFancyLeavesToggle:e=>{Z.fancyLeaves=e,Z.save();for(let e of nS.values())e.dirty=!0},onCloudsToggle:e=>{Z.cloudsEnabled=e,Z.save(),tC.mesh.visible=e},onWeatherToggle:e=>{Z.weatherEnabled=e,Z.save(),hS.enabled=e},onFpsCapChange:e=>Z.setFpsCap(e),onChunkUpdatesChange:e=>Z.setChunkUpdatesPerFrame(e),onMaxMobsChange:e=>{for(Z.setMaxMobs(e);gS.mobs.length>e;){let e=gS.mobs.pop();_9.remove(e.group)}},onPlayerDeath:()=>{oS=!1,Q.menuOpen=!0,Q.keys={},uC.showDeathScreen($.xpLevel)},onMenuStateChange:e=>{Q.menuOpen=e}});async function aC(){if(aS){for(let e of rS){let t=nS.get(e);t&&(aS.modifiedChunks[e]=t.data)}aS.gamemode=Q.gamemode,aS.player={x:Q.position.x,y:Q.position.y,z:Q.position.z,yaw:Q.yaw,pitch:Q.pitch,health:$.health,hunger:$.hunger,saturation:$.saturation,xpLevel:$.xpLevel,xpProgress:$.xpProgress},aS.timeOfDay=nC.timeOfDay,aS.hotbar=$.hotbar,aS.inventory=$.inventory,aS.furnaces=hC.serialize(),aS.chests=gC.serialize(),await lS.saveWorld(aS)}}function oC(e){Q.gamemode=e,Q.flyMode=e===`spectator`;let t=document.querySelector(`.mc-status-row`),n=document.querySelector(`.mc-xp-wrap`);t&&(t.style.visibility=e===`survival`?`visible`:`hidden`),n&&(n.style.visibility=e===`survival`?`visible`:`hidden`)}function sC(e,t){let n=`${e},${t}`;if(!nS.has(n)){let r=aS?.modifiedChunks?.[n],i=r&&r.length===49152?new Uint8Array(r):iS.generateChunk(e,t);nS.set(n,{data:i,opaqueMesh:null,waterMesh:null,dirty:!0})}return nS.get(n)}function cC(e,t){let n=Math.floor(e),r=Math.floor(t);sC(Math.floor(n/16),Math.floor(r/16));let i=e=>e>0&&e!==7&&e!==6&&e!==17&&e!==19&&e!==21&&e!==28&&e!==33&&(e<37||e>44),a=e=>e===0||e===28||e===33||e>=37&&e<=40||e===43||e===44;for(let e=125;e>-62;e--)if(i(uS(n,e,r))){let t=uS(n,e+1,r),i=uS(n,e+2,r);if(a(t)&&a(i))return e+1.02}return 65.02}function lC(e){if(cS.unlock(),uC?.hideAllMenus?.(),function(){for(let e of nS.values())e.opaqueMesh&&(_9.remove(e.opaqueMesh),_9.remove(e.waterMesh),e.opaqueMesh.geometry.dispose(),e.waterMesh.geometry.dispose()),e.tableTopMesh&&(_9.remove(e.tableTopMesh),e.tableTopMesh.geometry.dispose()),e.tableSideMesh&&(_9.remove(e.tableSideMesh),e.tableSideMesh.geometry.dispose());nS.clear(),rS.clear();for(let e of gS.mobs)_9.remove(e.group);gS.mobs.length=0,hC!==void 0&&hC.clear(),gC!==void 0&&gC.clear()}(),aS=e,iS=new a5(e.seed),nC.timeOfDay=typeof e.timeOfDay==`number`?e.timeOfDay:.18,e.modifiedChunks)for(let[t,n]of Object.entries(e.modifiedChunks))n&&n.length===49152&&(nS.set(t,{data:new Uint8Array(n),opaqueMesh:null,waterMesh:null,dirty:!0}),rS.add(t));if(oC(e.gamemode||`survival`),e.hotbar)$.hotbar=e.hotbar;else for(let e=0;e<$.hotbar.length;e++)$.hotbar[e]={id:0,name:`Empty`,color:`transparent`,count:0};if(Array.isArray(e.inventory)&&e.inventory.length===27)$.inventory=e.inventory;else for(let e=0;e<$.inventory.length;e++)$.inventory[e]={id:0,name:`Empty`,color:`transparent`,count:0};if(hC.deserialize(e.furnaces),gC.deserialize(e.chests),$.renderHotbar(),e.player){Q.position.set(e.player.x,e.player.y,e.player.z),Q.yaw=e.player.yaw||0,Q.pitch=e.player.pitch||0,$.xpLevel=e.player.xpLevel??1,$.xpProgress=e.player.xpProgress??.35,document.getElementById(`mcXpLevel`).textContent=$.xpLevel,document.getElementById(`mcXpFill`).style.width=`${Math.round($.xpProgress*100)}%`,$.healAll(),$.health=e.player.health??20,$.hunger=e.player.hunger??20,$.saturation=e.player.saturation??5,$.damage(0),sC(Math.floor(Q.position.x/16),Math.floor(Q.position.z/16));let t=uS(Math.floor(Q.position.x),Math.floor(Q.position.y-.5),Math.floor(Q.position.z)),n=uS(Math.floor(Q.position.x),Math.floor(Q.position.y),Math.floor(Q.position.z));(t===0&&n===0||n>0)&&(Q.position.y=cC(Q.position.x,Q.position.z)),Q.velocity.set(0,0,0),Q.fallDistance=0,iw(24)}else{let e=cC(8.5,8.5);Q.position.set(8.5,e,8.5),Q.velocity.set(0,0,0),Q.fallDistance=0,iw(24),$.healAll()}Z.maxMobs>0&&gS.spawnNear(Q.position,Z.maxMobs),Q.menuOpen=!1,oS=!0,tS.domElement.requestPointerLock?.()}var uC=new s9(lS,{onOpenOptions:()=>$.openOptionsModal(),onOpenMultiplayer:()=>fC.open(),onStartWorld:e=>lC(e),onRespawn:()=>{let e=cC(8.5,8.5);Q.position.set(8.5,e,8.5),Q.velocity.set(0,0,0),Q.fallDistance=0,iw(24),$.healAll(),Q.menuOpen=!1,oS=!0,tS.domElement.requestPointerLock?.()},onSaveAndQuit:async()=>{$.closeOptionsModal(),await aC(),oS=!1,Q.menuOpen=!0,uC.showTitleScreen()}});Q.onFallDamage=e=>{$.damage(e),cS.playBreak(2)};var dC=new f9(_9,sS.atlas,{onStatus:e=>{fC.setStatus(e),pC.log(`[MP] ${e}`,`system`)},onWorldSeed:e=>{typeof e==`number`&&aS?.seed!==e&&lC({id:`mp_${e}`,name:`Room Seed ${e}`,seed:e,gamemode:`survival`,modifiedChunks:{}})},onPeerJoin:e=>pC.log(`${e} joined the room.`,`system`),onPeerLeave:e=>pC.log(`${e} left the room.`,`system`),onRemoteBlock:(e,t,n,r)=>{fS(e,t,n,r,!1)},onLocalHit:e=>{$.damage(e),cS.playBreak(2)},onChat:(e,t)=>{e!==dC.username&&pC.log(`<${e}> ${t}`)}}),fC=new l9({onHost:({url:e,name:t,room:n})=>{let r=aS?.seed??1337;aS||lC({id:`host_${n}`,name:`Room ${n}`,seed:r,gamemode:`survival`,modifiedChunks:{}}),dC.connect(e,{username:t,room:n,seed:r}),fC.setStatus(`Hosting code ${n} (Seed ${r})`),pC.log(`Hosting room code ${n}. Share this code with friends!`,`system`)},onJoin:({url:e,name:t,room:n})=>{dC.connect(e,{username:t,room:n}),fC.setStatus(`Joining code ${n}...`)},onDisconnect:()=>{dC.disconnect(),fC.setStatus(`Disconnected`)},onOpenChange:e=>{Q.menuOpen=e,e&&(Q.keys={})}}),pC=new r9({isMenuOpen:()=>!oS||$.optionsModal.classList.contains(`visible`)||fC.isOpen||mC.isOpen||hC.isOpen||gC.isOpen,onOpenStateChange:e=>{Q.menuOpen=e,e&&(Q.keys={})},getPlayerPos:()=>Q.position,getUsername:()=>dC.connected?dC.username:fC.nameInput?.value?.trim()||`Player`,onSendChat:e=>dC.sendChat(e),onWeatherChange:(e,t)=>hS.setWeather(e,t),onTimeSet:e=>{nC.timeOfDay=e},onTimeAdd:e=>{nC.timeOfDay=(nC.timeOfDay+e+10)%1},onToggleFly:()=>(Q.flyMode=!Q.flyMode,Q.velocity.y=0,Q.fallDistance=0,Q.flyMode),onSpawnTeleport:()=>{let e=cC(8.5,8.5);Q.position.set(8.5,e,8.5),Q.velocity.set(0,0,0),Q.fallDistance=0,iw(24)},getSeed:()=>aS?.seed??iS.seed,getPosInfo:()=>{let e=Math.floor(Q.position.x),t=Math.floor(Q.position.y),n=Math.floor(Q.position.z),r=iS.getBiome(e,n),i=Math.floor((nC.timeOfDay*24+6)%24);return`XYZ: ${e}, ${t}, ${n} | Biome: ${r} | Clock: ${String(i).padStart(2,`0`)}:00`},onFeed:()=>{$.hunger=20,$.saturation=20,$.damage(0)},onXp:(e,t)=>{$.xpLevel=e===`add`?Math.max(0,$.xpLevel+t):Math.max(0,t),document.getElementById(`mcXpLevel`).textContent=$.xpLevel},onSetBlock:(e,t,n,r)=>fS(e,t,n,r,!0),onFill:(e,t,n,r,i,a,o)=>{let s=Math.min(e,r),c=Math.max(e,r),l=Math.max(-63,Math.min(t,i)),u=Math.min(127,Math.max(t,i)),d=Math.min(n,a),f=Math.max(n,a);if((c-s+1)*(u-l+1)*(f-d+1)>4096)return 0;let p=new Set,m=0;for(let e=s;e<=c;e++)for(let t=l;t<=u;t++)for(let n=d;n<=f;n++){let r=Math.floor(e/16),i=Math.floor(n/16),a=`${r},${i}`,s=nS.get(a);if(!s)continue;let c=(e%16+16)%16,l=(n%16+16)%16,u=t- -64;s.data[c*192*16+u*16+l]=o,rS.add(a),p.add(a),c===0&&p.add(`${r-1},${i}`),c===15&&p.add(`${r+1},${i}`),l===0&&p.add(`${r},${i-1}`),l===15&&p.add(`${r},${i+1}`),m++}for(let e of p){let[t,n]=e.split(`,`).map(Number);dS(t,n,nS.get(e))}return m},onKillMobs:e=>{let t=0;for(let n=gS.mobs.length-1;n>=0;n--){let r=gS.mobs[n];(e!==`hostiles`||r.hostile)&&(_9.remove(r.group),gS.mobs.splice(n,1),t++)}return t},onSummon:e=>{let t=new W;eS.getWorldDirection(t),t.y=0,t.lengthSq()<.01&&t.set(0,0,-1),t.normalize();let n=Q.position.x+t.x*(5+Math.random()*2),r=Q.position.z+t.z*(5+Math.random()*2),i=cC(n,r);gS.spawnType(e,{x:n,y:i,z:r})},onHostRoom:e=>{let t=(e||c9()).toUpperCase();fC.codeInput.value=t;let n=fC.getFormValues();fC.callbacks.onHost?.(n)},onJoinRoom:({room:e,url:t,name:n})=>{t&&(fC.urlInput.value=t),n&&(fC.nameInput.value=n),fC.codeInput.value=e;let r=fC.getFormValues();fC.callbacks.onJoin?.(r)},onGamemodeChange:e=>{oC(e),e===`creative`&&pC.log(`Double-tap Space to fly!`,`system`)},onTeleport:(e,t,n)=>{Q.position.set(e,t,n),Q.velocity.set(0,0,0),Q.fallDistance=0},onGive:(e,t)=>{for(let n=0;n<t;n++)$.addBlockToInventory(e)},onClear:()=>{$.clearAllSlots()},onHeal:()=>$.healAll(),onRespawn:()=>$.damage(20)}),mC=new e($,{isBlocked:()=>!oS||$.optionsModal.classList.contains(`visible`)||pC.isOpen||fC.isOpen||hC.isOpen||gC.isOpen,onStateChange:e=>{Q.menuOpen=e,e&&(Q.keys={})},onCraftSuccess:()=>cS.playPickup()}),hC=new t($,{isBlocked:()=>!oS||$.optionsModal.classList.contains(`visible`)||pC.isOpen||fC.isOpen||mC.isOpen||gC.isOpen,onStateChange:e=>{Q.menuOpen=e,e&&(Q.keys={})},onTakeOutput:()=>cS.playPickup(),onSmeltComplete:()=>cS.playPickup()}),gC=new n($,{isBlocked:()=>!oS||$.optionsModal.classList.contains(`visible`)||pC.isOpen||fC.isOpen||mC.isOpen||hC.isOpen,onStateChange:e=>{Q.menuOpen=e,e&&(Q.keys={})}});window.addEventListener(`mouseup`,e=>{e.button===0&&(eC.isMining=!1)}),window.addEventListener(`mousedown`,e=>{if(cS.unlock(),oS&&document.pointerLockElement===tS.domElement){if((e.button===0||e.button===2)&&_S.swing(),e.button===0){if(dC.tryHitPeer(eS,2)){cS.playBreak(2);return}let e=a[$.getSelectedBlockId()]?.damage||4;if(gS.tryHitMob(eS,(e,t)=>{let n=Math.floor(t.x),r=Math.floor(t.y),i=Math.floor(t.z);if(e===`pig`||e===`cow`||e===`sheep`){let t=e===`pig`?201:e===`cow`?208:202,a=1+Math.floor(Math.random()*2);for(let e=0;e<a;e++)mS.spawn(n,r,i,t);$.addXp(.22)}else $.addXp(.48),e===`zombie`&&Math.random()<.25?mS.spawn(n,r,i,110):e===`skeleton`?mS.spawn(n,r,i,102):e===`creeper`&&mS.spawn(n,r,i,112);cS.playPickup()},e)){cS.playBreak(2);return}eC.isMining=!0}else e.button===2&&g9(!e.shiftKey)}});var _C=`ontouchstart`in window||navigator.maxTouchPoints>0,ew=null,tw=0,nw=0;function rw(e){for(let t of e.changedTouches)if(t.identifier===ew){ew=null;break}}function iw(e=Z.chunkUpdatesPerFrame){let t=Math.floor(Q.position.x/16),n=Math.floor(Q.position.z/16),r=Z.renderDistance;for(let[e,i]of nS.entries()){let[a,o]=e.split(`,`).map(Number);(Math.abs(a-t)>r+1||Math.abs(o-n)>r+1)&&(i.opaqueMesh&&(_9.remove(i.opaqueMesh),_9.remove(i.waterMesh),i.opaqueMesh.geometry.dispose(),i.waterMesh.geometry.dispose()),i.tableTopMesh&&(_9.remove(i.tableTopMesh),i.tableTopMesh.geometry.dispose()),i.tableSideMesh&&(_9.remove(i.tableSideMesh),i.tableSideMesh.geometry.dispose()),rS.has(e)&&aS&&(aS.modifiedChunks[e]=i.data),nS.delete(e))}let i=[];for(let e=-r;e<=r;e++)for(let a=-r;a<=r;a++){let o=e*e+a*a;if(o>r*r+1)continue;let s=t+e,c=n+a,l=`${s},${c}`,u=nS.get(l);(!u||u.dirty)&&i.push({cx:s,cz:c,distSq:o,isNew:!u})}i.sort((e,t)=>e.distSq-t.distSq);let a=0;for(let t=0;t<i.length&&a<e;t++){let{cx:e,cz:n,isNew:r}=i[t],o=`${e},${n}`;if(r){let t=aS?.modifiedChunks?.[o],r=t&&t.length===49152?new Uint8Array(t):iS.generateChunk(e,n);nS.set(o,{data:r,opaqueMesh:null,waterMesh:null,dirty:!0});let i=nS.get(`${e-1},${n}`);i&&(i.dirty=!0);let a=nS.get(`${e+1},${n}`);a&&(a.dirty=!0);let s=nS.get(`${e},${n-1}`);s&&(s.dirty=!0);let c=nS.get(`${e},${n+1}`);c&&(c.dirty=!0)}dS(e,n,nS.get(o)),a++}}tS.domElement.style.touchAction=`none`,tS.domElement.addEventListener(`touchstart`,e=>{if(cS.unlock(),!oS||Q.menuOpen||(e.preventDefault(),ew!==null))return;let t=e.changedTouches[0];ew=t.identifier,tw=t.clientX,nw=t.clientY},{passive:!1}),tS.domElement.addEventListener(`touchmove`,e=>{if(oS&&!Q.menuOpen&&ew!==null){e.preventDefault();for(let t of e.changedTouches)if(t.identifier===ew){let e=t.clientX-tw,n=t.clientY-nw;tw=t.clientX,nw=t.clientY;let r=.0048*(Z.mouseSensitivity||1);Q.yaw-=e*r,Q.pitch=Math.max(-Math.PI/2+.01,Math.min(Math.PI/2-.01,Q.pitch-n*r)),eS.rotation.order=`YXZ`,eS.rotation.y=Q.yaw,eS.rotation.x=Q.pitch;break}}},{passive:!1}),tS.domElement.addEventListener(`touchend`,rw),tS.domElement.addEventListener(`touchcancel`,rw),window.addEventListener(`keydown`,e=>{e.repeat||oS&&!Q.menuOpen&&document.pointerLockElement===tS.domElement&&e.code===h9.place&&(e.preventDefault(),g9(!e.shiftKey))}),function(){if(!_C)return;let e=document.createElement(`div`);e.id=`touch-controls`,e.style.cssText=`position:fixed;inset:0;pointer-events:none;z-index:20;user-select:none;`;let t=(e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=e,n.style.cssText=`pointer-events:auto;position:fixed;padding:12px 16px;font-size:15px;border-radius:10px;border:1px solid rgba(255,255,255,0.35);background:rgba(0,0,0,0.45);color:#fff;touch-action:none;${t}`,n},n=(e,t)=>{let n=e=>{e.preventDefault(),Q.keys[t]=!0},r=e=>{e.preventDefault(),Q.keys[t]=!1};e.addEventListener(`touchstart`,n),e.addEventListener(`touchend`,r),e.addEventListener(`touchcancel`,r)},r=t(`W`,`left:74px;bottom:130px;`),i=t(`A`,`left:20px;bottom:76px;`),o=t(`S`,`left:74px;bottom:22px;`),s=t(`D`,`left:128px;bottom:76px;`);n(r,`KeyW`),n(i,`KeyA`),n(o,`KeyS`),n(s,`KeyD`);let c=t(`Jump`,`right:24px;bottom:130px;`);n(c,`Space`);let l=t(`Mine`,`right:104px;bottom:76px;`);l.addEventListener(`touchstart`,e=>{if(e.preventDefault(),!oS||Q.menuOpen)return;_S.swing();let t=a[$.getSelectedBlockId()]?.damage||4;gS.tryHitMob(eS,(e,t)=>{let n=Math.floor(t.x),r=Math.floor(t.y),i=Math.floor(t.z);if(e===`pig`||e===`cow`||e===`sheep`){let t=e===`pig`?201:e===`cow`?208:202;mS.spawn(n,r,i,t),$.addXp(.22)}else $.addXp(.48);cS.playPickup()},t)?cS.playBreak(2):eC.isMining=!0});let u=e=>{e.preventDefault(),eC.isMining=!1};l.addEventListener(`touchend`,u),l.addEventListener(`touchcancel`,u);let d=t(`Place`,`right:24px;bottom:76px;`);d.addEventListener(`touchstart`,e=>{e.preventDefault(),g9(!0)});let f=t(`Inv`,`right:24px;bottom:184px;padding:10px 14px;`);f.addEventListener(`touchstart`,e=>{e.preventDefault(),mC.isOpen?mC.close():mC.open(!1)});let p=t(`/`,`right:88px;bottom:184px;padding:10px 14px;`);p.addEventListener(`touchstart`,e=>{e.preventDefault(),pC.open(`/`)}),e.append(r,i,o,s,c,l,d,f,p),document.body.appendChild(e)}(),window.addEventListener(`contextmenu`,e=>e.preventDefault()),setInterval(()=>{oS&&aC()},3e4);var aw=performance.now(),ow=0,sw=0;function cw(e){requestAnimationFrame(cw);let t=(e-aw)/1e3;if(Z.fpsCap>0&&t<1/Z.fpsCap-.001)return;aw=e;let n=Math.min(t,.05);if(oS){let e=Q.position.x,t=Q.position.z;Q.canSprint=Q.gamemode!==`survival`||$.hunger>6,Q.update(n),Z.cloudsEnabled&&tC.update(n,Q.position);let r=Math.hypot(Q.position.x-e,Q.position.z-t);$.updateSurvival(n,Q.isSprinting,r,Q.gamemode);let i=Math.hypot(Q.velocity.x,Q.velocity.z);_S.update(n,$.getSelectedBlockId(),i,Q.grounded,Q.flyMode),!Q.flyMode&&(Q.grounded||Q.inWater)&&(sw+=r)>2.4&&(sw=0,cS.playStep(Q.inWater)),pS.update(eS),eC.update(n,pS.hitResult,Q.gamemode,e=>{let t=e.blockId;if(fS(e.x,e.y,e.z,0,!0),t>=41&&t<=44){let n=t===41||t===43?e.y+1:e.y-1,r=uS(e.x,n,e.z);r>=41&&r<=44&&fS(e.x,n,e.z,0,!0)}if(t===13){let t=hC.removeFurnace(e.x,e.y,e.z);if(Q.gamemode===`survival`)for(let n of t)for(let t=0;t<n.count;t++)mS.spawn(e.x,e.y,e.z,n.id)}else if(t===36){let t=gC.removeChest(e.x,e.y,e.z);if(Q.gamemode===`survival`)for(let n of t)for(let t=0;t<n.count;t++)mS.spawn(e.x,e.y,e.z,n.id)}Q.gamemode===`survival`&&(t===9?$.addXp(.18):t===10?$.addXp(.28):t===29?$.addXp(.38):t===11&&$.addXp(.65),t===3?mS.spawn(e.x,e.y,e.z,14):t===28?mS.spawn(e.x,e.y,e.z,205):t===6&&Math.random()<.14?mS.spawn(e.x,e.y,e.z,207):t>=37&&t<=40?mS.spawn(e.x,e.y,e.z,33):t>=41&&t<=44?mS.spawn(e.x,e.y,e.z,41):mS.spawn(e.x,e.y,e.z,t)),cS.playBreak(t)},()=>{_S.isSwinging||_S.swing()}),hC.update(n),mS.update(n,Q.position,e=>{$.addBlockToInventory(e),cS.playPickup()});let a=rC(n);Z.maxMobs>0&&gS.update(n,Q.position,{daylight:a,gamemode:Q.gamemode,maxMobs:Z.maxMobs}),dC.update(n,Q,$.getSelectedBlockId(),_S.isSwinging),iw(Z.chunkUpdatesPerFrame),tS.render(_9,eS)}if(Z.showPerfHud&&e-ow>250){ow=e;let n=Q.gamemode.charAt(0).toUpperCase()+Q.gamemode.slice(1);$.updateStats({fps:t>0?1/t:60,frameTime:t*1e3,calls:tS.info.render.calls,triangles:tS.info.render.triangles,chunks:nS.size,pos:Q.position,flyMode:n})}}Q.menuOpen=!0,requestAnimationFrame(cw),window.addEventListener(`resize`,()=>{eS.aspect=window.innerWidth/window.innerHeight,eS.updateProjectionMatrix(),tS.setSize(window.innerWidth,window.innerHeight),tS.setPixelRatio(Math.min(window.devicePixelRatio,2)*Z.resolutionScale)});