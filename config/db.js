const mongoose = require('mongoose');
const Video = require('../models/Video');
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/learnhub';
async function connect() {
  await mongoose.connect(MONGO_URI);
  const count = await Video.countDocuments();
  if (count === 0) {
    console.log('Seeding sample videos...');

    const seed = [
      { language: 'csharp', videos: [
        'GhQdlIFylQ8', 'YrtFtdTTfv0', 'gfkTfcpWqAY', 'qZpMX8Re_2Q',
'M5ugY7fWydE', 'SXmVym6L8dw', 'wxznTygnRfQ', 'IFayQioG71A',
'pReR6Z9rK-o', 'YrtFtdTTfv0', 'M5ugY7fWydE', 'SXmVym6L8dw',
'wxznTygnRfQ', 'IFayQioG71A', 'pReR6Z9rK-o', 'YrtFtdTTfv0',
'M5ugY7fWydE', 'SXmVym6L8dw', 'wxznTygnRfQ', 'IFayQioG71A'

      ]},
            { language: 'java', videos: [
    'eIrMbAQSU34','BGTx91t8q50','A74TOX803D0','xTtL8E4LzTQ','PLVHgQku8Z9360Q_1pOd6R8pdzwURY3kPz',
    '-h9nFXGK1oE','cdXMm4SCpac','7sQBEfunHDQ','Qgl81fPcLc8','PLFwtOeBl_dX0gFnaVIETOrXWNfaUDG0f1',
    'RRubcjpTkks','drQK8ciCAjY','b5l5UodFzMo','7-lK9EpBS_Y','pz8xou3zceE',
    'hZOHP8CV_pw','x1RCEvYRTz0','UmnCZ7-9yDY','Hl-zzrqQoSE'

    ]},


      { language: 'python', videos: [
        'rfscVS0vtbw','kqtD5dpn9C8','WGJJIrtnfpk','Y8Tko2YC5hA','VchuKL44s6E',
        'N4mEzFDjqtA','xk4_1vDrzzo','gZwGD1Srpk0','t8pPdKYpowI','2Fp1N6dof0Y',
        'eWRfhZUzrAc','4F2m91eKmts','Z1Yd7upQsXY','oBt53YbR9Kk','E-1xI85Zog8',
        'b093aqAZiPU','kLZuut1fYzQ','DLn3jOsNRVE','WFr2WgN9_xE','zOjov-2OZ0E'
      ]},
      { language: 'javascript', videos: [
        'upDLs1sn7g4','PkZNo7MFNFg','W6NZfCO5SIk','hdI2bqOjy3c','RBSGKlAvoiM',
        'yfoY53QXEnI','B7wHpNUUT4Y','Mus_vwhTCq0','fju9ii8YsGs',
        '8dWL3wF_OMw','1Rs2ND1ryYc','a5LrL6tGcAE','HkFlM73G-hk','jS4aFq5-91M',
        'Oe421EPjeBE','Qqx_wzMmFeA','DHjqpvDnNGE','uDwSnnhl1Ng','uGhKqb2Ow3E','lfmg-EJ8gm4', 'Ihy0QziLDf0', 'hLLzMlDYKZg', 'DKlZRKmMdRQ', '1RYDBz2Hwls',
 'WhCYEW_J870', '_GTMOmRrqkU', 'GFO_txvwK_c', 'g6Og-5bKXU4', 'I5kj-YsmWjM',
 'hdI2bqOjy3c', 'W6NZfCO5SIk', 'FtaQSdrl7YA', 'vJIelW3DGYs', 'v4CMiaSfgNI',
 '74_7LrRe5DI', '_hth0DIRp4A', 'EwMkInapmF4', 'vJIelW3DGYs', 'vJIelW3DGYs'

      ]},
       { language: 'c', videos: [
    'KJgsSFOSQv0','87SH2Cn0s9A','xND0t1pr3KY','_MF8L7ZxwRE',
  'aZb0iu4uGwA','YlW2X5obUW8','2NWeucMKrLI','nrbBmoINqtk',
   '0Sg6QHmlFJE','5Bn8h6Id14U','CPjZKsUYSXg',
'87SH2Cn0s9A','YlW2X5obUW8','KJgsSFOSQv0','0Sg6QHmlFJE',
'nrbBmoINqtk','5Bn8h6Id14U','VSEnzzjAm0c','wKoGImLA2KA',
'IBjGjDbwxSg','1qMemP9bTgs'

  ]},
      
      { language: 'swift', videos: [
        '8Xg7E9shq0U','CwA1VWP0Ldw','xfvdxQJj7Vw','Ulp1Kimblg0',
        'Hhf5pnWG1II','ySa58y1SRy0','wargRHa8oKQ','zSMSjGZhzo0',
        'b1oC7sLIgpI','Ldd1yECICVs','oHgU6_1K5lY','hF3Iiz3g2Fk',
        '9U0w0Lqic_U','Jb2bzKK0q6E','_hxWmNf7m2w','oWxrfzMUyKs',
        'cX_qvS1hUbs','O0rmY7rq34c','PjDY1XKud7Q','aK6AvkE7w9I'

      ]},
      { language: 'kotlin', videos: [
        'F9UC9DY-vIU','EExSSotojVI','dzUc9vrsldM','blKkRoZPxLc',
         'AeC4G-H-MQA','8Ds57M1wCGA','wuiT4T_LJQo','iYrgWO2oibY',
        'Lsss_AsLUxE','5flXf8nuq60','BCSlZIUj18Y','AODc2LNeSZ8', 'ilXV6xLAkUc', 'd2yBezBTlpQ', 'imvVulRCRgI',
 'yajJUwhAf5s', 'YF1p0VQ3vZA', '7kRGwvzJB7w', 'WvKRL1DIbbc',
 'UX-07WbNGeE', 'HTgd3zEl2_0', 'F0jmoGJXkmg', 'QGuvzOA5nMg',
 'Pi6RDFJwN8g', 'Gl_vL4cZaLc', 'iyqu7hpGWIU', 'tB_meK_Fn8E',
 'ydQKf3s7y8k', 'Jz9qYMQP1DA', 'vEAv2UUpaG8', '5z2IJGI3QTA'


      ]},
      { language: 'go', videos: [
        'YS4e4q9oBaU','Q0sKAMal4WQ','8uiZC0l4Ajw','2-pPAvqyluI',
        'SqrbIlUwR0U','Yo2xmii7TbA','JoJ8Sw5Yb4c','etSN4X_fCnM','Q0sKAMal4WQ',
        'MhBHG9vs1ck','Q0sKAMal4WQ','etSN4X_fCnM','ty49_v1tV44','yyUHQIec83I',
       '8uiZC0l4Ajw','un6ZyFkqFKo','YS4e4q9oBaU','JoJ8Sw5Yb4',
       'XCZWyN9ZbEQ'

      ]},
      { language: 'rust', videos: [
        'ygL_xcavzQ4','TKo9jRBmL14','zF34dRivLOw','aI_HhzzHczo','oJ6Q7UqYgIo',
        '5C_HPTJg5ek','MSi3Ew6N3xI','1ZvqCjv1ctM','B2mDNjSk7A8','O71cpuJ0-bM',
        'PjCOCzjpNyM','eYmn6RvxjFY','nqCjNhvc0Kk','R57dB1qv4tU','ODzYtO_gwfg',
        '6f3lLQFvZyM','YkIuXt04h4w','kRtOjyA_NlA','lP-JsB0w_gI','h4A5yU3jSck'
      ]},
      {
  language: 'typescript', videos: [
    'd56mG7DezGs','30LWjhZzg50', 'gieEQFIfgYc','3mDny9XAgic',    
     'ZchBYjHFCC4', 'SpwzRDUQ1GI','G3MPUR-6_Xk',     
    'd56mG7DezGs','gieEQFIfgYc','30LWjhZzg50','iJkaAJUzeWQ',
     '3mDny9XAgic','K01hLNDdqg4','SpwzRDUQ1GI','30LWjhZzg50', 'gieEQFIfgYc', '3mDny9XAgic',
 'ZchBYjHFCC4', 'SpwzRDUQ1GI', 'G3MPUR-6_Xk',
 'd56mG7DezGs', 'iJkaAJUzeWQ', 'K01hLNDdqg4',
 'rAy_3SIqT-E', 'BCg4U1FzODs', 'TPACABQTHvM',
 'mA2FgIRxwqo', 'NjN00cM18Z4', 'FJDVKeh7RJI',
 'zQnBQ4tB3ZA', 'vGzmgv2U8fs', 'ub3P8c3C150',
 'qJr92K_hKl0', 'ITogH7lJTyE'


  ]
},
{
  language: 'php',
  videos: [
    'OK_JCtrrv-c','BUCiSSyIGGU','zZ6vybT1HQs','l4_Vn-sTBL8','oEgLT1hGX4U',  
    'sVbEyFZKgqk', 't0syDUSbdfE','fw5ObX8P6as','m52ljs78S24'  ,
    'BUCiSSyIGGU','zZ6vybT1HQs','l4_Vn-sTBL8','SI69DXbYHXU',
   'ZdP0KM49IVk','m52ljs78S24','OK_JCtrrv-c','fw5ObX8P6as',
    'sVbEyFZKgqk','PHPForBeginnersCrashCourse'  

  ]
},
{
  language: 'html',
  videos: [
    'kUMe1FH4CHE',  // Learn HTML – Full Tutorial for Beginners :contentReference[oaicite:0]{index=0}
    'mJgBOIoGihA',  // HTML Full Course for Beginners | Complete All-in-One :contentReference[oaicite:1]{index=1}
    'qz0aGYrrlhU',  // HTML Tutorial for Beginners: HTML Crash Course :contentReference[oaicite:2]{index=2}
    'G3e-cpL7ofc',  // HTML & CSS Full Course - Beginner to Pro :contentReference[oaicite:3]{index=3}
    'HGTJBPNC-Gw',  // HTML & CSS Full Course for free :contentReference[oaicite:4]{index=4}
    'rklidcZ-aLU',  // HTML Complete Course (2024) for Beginners | Projects … :contentReference[oaicite:5]{index=5}
    'HcOc7P5BMi4',  // HTML Tutorial for Beginners | Complete HTML with Notes … :contentReference[oaicite:6]{index=6}
    'W6NZfCO5SIk',  // “HTML Tutorial for Beginners: Learn HTML in 12 Minutes” (Traversy Media)
    'UB1O30fR-EE',  // “HTML & CSS Tutorial for Beginners – Full Course” (FreeCodeCamp)
    'PI-500ObQ4U',  // “HTML Crash Course for Absolute Beginners” (Well-known short format)
    'yfoY53QXEnI',  // “Build Your First Web Page | HTML & CSS Basics”
    'pQN-pnXPaVg','UB1O30fR-EE','qz0aGYrrlhU','mJgBOIoGihA',
'N8YMl4Ezp4g','HD13eq_Pmp8','Gs5yi3Hi5qo','kUMe1FH4CHE',
'ZPMtug9qExk','916GWv2Qs08','FQdaUv95mR8','gj2f8ukl_VY',
'StJsk_3UQDU','0AZ2FJen7w4'

  ]
},{
  language: 'matlab',
  videos: [
    '7f50sQYjNRA',    // MATLAB Crash Course for Beginners :contentReference[oaicite:0]{index=0}
    'sLxdNdC6Mds',    // MATLAB Crash Course! ~25 Minutes Tutorial :contentReference[oaicite:1]{index=1}
    'tBWMn4y1Yfo',    // Learn MATLAB in ONE Video (~30 mins) :contentReference[oaicite:2]{index=2}
    'dD0NMXxxzgU',    // MATLAB crash course for beginner | Complete matlab course :contentReference[oaicite:3]{index=3}
    'T_ekAD7U-wU',    // The Complete MATLAB Course: Beginner to Advanced! :contentReference[oaicite:4]{index=4}
    '9ZABjL88iY0',    // MATLAB for Everyone - Crash course for absolute beginners! :contentReference[oaicite:5]{index=5}
    'qGiKv3-02vw',    // Complete MATLAB Tutorial for Beginners :contentReference[oaicite:6]{index=6}
    'NSSTkkKRabI',     // MATLAB Tutorial – pretty much everything all in one video :contentReference[oaicite:7]{index=7}
    'yechyHckc-g',   // “Introduction to MATLAB for beginners” :contentReference[oaicite:0]{index=0}
    '1XiIZczRyAQ',   // “Introduction to MATLAB for beginners | How to use MATLAB” :contentReference[oaicite:1]{index=1}
    '1PSFLKiEV7U',   // “Matlab Tutorial for Beginners – 2021” :contentReference[oaicite:2]{index=2}
    'T_ekAD7U-wU',   // “The Complete MATLAB Course: Beginner to Advanced!” :contentReference[oaicite:3]{index=3}
    'qGiKv3-02vw',
    '7f50sQYjNRA','tBWMn4y1Yfo','T_ekAD7U-wU','1XiIZczRyAQ',
'qGiKv3-02vw','eyTeL0FvWgU','G3X-5Zp7X6o','1Q8d1xvI84E',
'ZzS9t2vZz28','j6WwQ9FV9Js'
 
  ]
},

{
  language: 'dart',
  videos: [
    "Ej_Pcr4uC2Q",
    "Fqcsow_7go4",
    "QGqMJzywasg",
    "JZukfxvc7Mc",
    "ho8VD4HTRJI",
    "PLeKQz1VjpjFqqXLvQ8rTnYxZcUqEGA0dm",
    "5xlVP04905w",
    "OBDWm6xSyT0",
    "c-ydMfJNfyY",
    "F3JuuYuOUK4",
    "Q0sKAMal4WQ",
    "8uiZC0l4Ajw",
    "S4dXS8A6eNg",
    "2-pPAvqyluI",
    "rjMH0wS0dVw",
    "SqrbS5DKDQc",
    "1r4AmN8ORZ8",
    "1MXIGYrMk80",
    "LSiPEnn-0fA",
    "p-cB_Hfs63U"
  ]
},
{
  language: 'scala',
  videos: [
    "OfngvXKNkpM",
    "i9o70PMqMGY",
    "mKH1sgohgFE",
    "BDU7bae68-Q",
    "tamJAEtSEEo",
    "Ytfw8Bg86p4",
    "cx1Sh-s5EpY",
    'OfngvXKNkpM', 'i9o70PMqMGY', 'mKH1sgohgFE', 'BDU7bae68-Q',
    'BDU7bae68-Q', 'tamJAEtSEEo', '-8V6bMjThNo', 'PzQ3DBrHW-U',
    'PLmtsMNDRU0BxryRX4wiwrTZ661xcp6VPM', 'PLJGDHERh23x9Y1Or4y4k2p04FEfSMWIVs'

  ]
},
// {
//   language: 'clojure',
//   videos: [
//     "ZkJcVCW9GqY",
//     "mzNBRmZHmD4",
//     "ciGyHkDuPAE",
//     "evmRpr_DEBQ",
//     "SqWxDklYS9s",
//     "zFPiPBIkAcQ",
//     "cigyHkDuPAE",
//     "evmRpr_DEBQ",
// 'ZkJcVCW9GqY', 'mzNBRmZHmD4', 'ciGyHkDuPAE', 'hN0HTJXDBfI', 'evmRpr_DEBQ',
//  'LqVyP_EGKqw', 'MXBK8f7EuJU', '9WRI69ykvQ0', 'PLqunUpREWrwKdi3DEkTnIia54JjnWk8JB',
//  'UC6yONKYeoE2P3bsahDtsimg', 'PLXsXu5srjNlxI7b2smnHxDeMMwR4mVZ2m',
//  'PLtNErhYMkHnEqbduc9isON3nBHUULOSY6', 'PL0m0Z1pN0x0X4K2gq6X5kZ7t7m3u8tq5',
//  'PL4Cz5fG6q6c0tP0v5X0q0c0V0X0X0X0X', 'PL0m0Z1pN0x0X4K2gq6X5kZ7t7m3u8tq5',
//  'PL4Cz5fG6q6c0tP0v5X0q0c0V0X0X0X0X', 'PL0m0Z1pN0x0X4K2gq6X5kZ7t7m3u8tq5',
//  'PL4Cz5fG6q6c0tP0v5X0q0c0V0X0X0X0X', 'PL0m0Z1pN0x0X4K2gq6X5kZ7t7m3u8tq5'
//   ]
// },
{
  language: 'lua',
  videos: [
    "1srFmjt1Ib0",
    "zi-svfdcUc8",
    "4NKMtazVNe8",
    "iMacxZQMPXs",
    "H1CSE86242U",
    "f-v00iiqFOw",
    "1S_lR4sOfq8",
    "L8eJXcuEbfE",
    "bWNY7PEr3Gs",
    "zDKK_1hxW_o",
    "I549C6SmUnk",
    '1srFmjt1Ib0','zi-svfdcUc8','LpSe6zut3ME','H1CSE86242U',
    '4NKMtazVNe8','iMacxZQMPXs','CuWfgiwI73Q','TAjh6AXLk-Y','1srFmjt1Ib0', 'zi-svfdcUc8', 'f-v00iiqFOw', 'iMacxZQMPXs',
 'H1CSE86242U', 'CuWfgiwI73Q', '4NKMtazVNe8', 'bWNY7PEr3Gs',
 'KDkMZo4lnP4', 'Pvnqg8XgDfw', 'DhMM7r1FPmM', 'KdMZo4lnP4',  
 'wdOIh8Kz614', 'oV1JG4UCbek', 'FeJYjMnLydo', 'n0V7Lj8cFO8',
 'iMacxZQMPXs', 'rAy_3SIqT-E', 'AODc2LNeSZ8', 'G3MPUR-6_Xk'


  ]
},
{
  language: 'sql',
  videos: [
    "OT1RErkfLNQ",
    "h0nxCDiD-zg",
    "Rm0xH2Vpfi0",
    "7S_tz1z_5bA",
    "HXV3zeQKqGY",
    "q_JsgpiuY98",
    "5OdVJbNCSso",
    'h0nxCDiD-zg','5OdVJbNCSso','OT1RErkfLNQ','7S_tz1z_5bA',
  'q_JsgpiuY98','iuvzjf7nU1I','zPes5jBZ62c','l8DCPaHc5TQ',
'S86phsLFW1E','yBQZJHJ5gOo','7mz73uXD9DA','xiUTqnI6xk8',
'gEuAiakxRRE','0OQJDd3QqQM','_H4h-tWvuxs','9Pzj7Aj25lw'
  ]
},

{
  language: 'groovy',
  videos: [
    "vDtENU-3Lwo",
    "4vMyswKt6YQ",
    "B98jc8hdu9g",
    "nPGKyeiLmCM",
    "pjS4aSPTTO4",
    "3g1DX_0VXyw",
    "YgqTSKlCjFc",
    "rQwm9--DMIA",
    "4nzKPx74Mo4",
    'vDtENU-3Lwo','4vMyswKt6YQ','B98jc8hdu9g','YgqTSKlCjFc',
   'nPGKyeiLmCM','3g1DX_0VXyw','-7dBuqvPUjw','pjS4aSPTTO4',
   '0lCplq7C_-k','prLRWsECdTA','vDtENU-3Lwo',  
 '4vMyswKt6YQ',  
 'B98jc8hdu9g',  
 'AvkMDBfrdgY',  
 'YgqTSKlCjFc',  
 '0lCplq7C_-k',  'jS4aSPTTO4',  
 '3g1DX_0VXyw',  
 'prLRWsECdTA',  // What is Groovy scripting Class 01 :contentReference[oaicite:8]{index=8}
 'rCdudyyhUME',  // Master Groovy Scripting Techniques :contentReference[oaicite:9]{index=9}
 'ipGYRAqdu7c',  // How to setup Groovy (Ep 16) :contentReference[oaicite:10]{index=10}



  ]
},

{
  language: 'haskell',
  videos: [
    "TklkNLihQ_A",
    "02_H3LjqMr8",
    "wiBtIX8Nlcc",
    "fGYf84aOSk4",
    "I7QNRf4FdEU",
    "jjuSXbv1nW8",
    "Qa8IfEeBJqk",
    "JjzBFVhkeMA",
    "Vgu82wiiZ90",
    "Cdh8WJOj8pM",
    '02_H3LjqMr8', 'wiBtIX8Nlcc', 'I7QNRf4FdEU', 'JjzBFVhkeMA',
'Qa8IfEeBJqk', 'Vgu82wiiZ90', 'jjuSXbv1nW8', 'gK0hMxJhqwM',
'TklkNLihQ_A', 'fGYf84aOSk4',
'02_H3LjqMr8', 'TklkNLihQ_A', 'fGYf84aOSk4', 'wiBtIX8Nlcc', 'pkU8eiNZipQ', 
 '2f2kCt32RCU', 'gK0hMxJhqwM', 'JjzBFVhkeMA', 'OuFcEQJs34w', 'I7QNRf4FdEU', 
 '1UyQ0fn6ke4', '5DNZ-aEN4N4', 'psTTKGj9G6Y', 'gLr2u6CjSsM', '5UCYnhVwDZY', 
 '0HImO-me_sg', '9dk7_GDNocQ', 'bB4fmQiUYPw', 'IMlDZNWTurw', '3kvXd5Xyl58'


  ]
},
{
  language: 'perl',
  videos: [
    "WEghIXs8F6c",
    "dKlh0QXq6nk",
    "IoLVCEr207w",
    "_hth0DIRp4A",
    "74_7LrRe5DI",
    
    "vJIelW3DGYs",
    "VgL4yp9bBXI",
    "mrQt9WsoT1M",
  
    'WEghIXs8F6c','dKlh0QXq6nk','_hth0DIRp4A','vJIelW3DGYs',
'74_7LrRe5DI','IoLVCEr207w','o3STfiGl6h4','nIuWQ84wT2s',
'u3DALye3M6E','eXBCcHHTWew','GHuUxCiGRwI','WEghIXs8F6c', 'dKlh0QXq6nk', 'eXBCcHHTWew', 'vJIelW3DGYs', 'v4CMiaSfgNI',
 '74_7LrRe5DI', '_hth0DIRp4A', 'EwMkInapmF4', 'vJIelW3DGYs', 'vJIelW3DGYs',

 


  ]
},


{
  language: 'fortran',
  videos: [
    "d_ZNWPNzspg",
    "4O5CPdi3VvY",
    "05N6PecJw-E",
    "6l4yqTR6jq0",
    "OE01hgDfrnA",
    "s9KxEdq-LG4",
    "PvUQndB8R9s",
    "X1x0fgn1tMo",
    
    "4ygaA_y1wvQ",
    '__2UgFNYgf8','OE01hgDfrnA','PvUQndB8R9s','4O5CPdi3VvY',
   'd_ZNWPNzspg','x8AgYlR7XHg',
'QAciXDISbMQ', 'FYMeFOcnzco', '5taa9x8EeW4', 'Z8OtFoC4KlE', 'zVJvxBDMurk', 
 'JoLAFe3yIo8', '7eMLYKLK9wY', 'sWClPGSQFr0', 'foOZ8t8gmAk', 'W-G2LV-hPIY', 
 '3Pe_fLDV2vk', 'd_ZNWPNzspg', 'nf6U0mgfegY', 'd7Iy7ovWWFI', 'd7Iy7ovWWFI', 
 'd_ZNWPNzspg', 'nf6U0mgfegY', 'd7Iy7ovWWFI', 'd7Iy7ovWWFI', 'd_ZNWPNzspg'
]


  
},




   ];
    await Video.insertMany(seed.map(s => ({ language: s.language, videos: s.videos })));
    console.log('Seed complete');
  }
}

module.exports = { connect, MONGO_URI };
