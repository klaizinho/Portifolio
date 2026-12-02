export type Lang = "en" | "pt";
export type L10n = { en: string; pt: string };
export type Project = { id: string; cat: string; fmt: string; client: string; thumb: string; url: string; views: number; title: L10n; role: L10n; desc: L10n };
export type OrbitItem = { cat: string; pid: string; img: string; v?: number; sq?: number; src?: string; clip?: string; raw?: string; kind?: "wipe"; vr?: string; vf?: string };
export type Post = { k: string; p: "YouTube" | "Instagram"; c: string; t: string; v: number; u: string; vert?: number; sq?: number };

/* ============ EDIT YOUR CONTENT HERE ============
   Projects, posts with real view counts, the hero ring and the kit.
   To add a posted video: add it to POSTS (and to MEDIA if the file is in public/media). */

/** the showreel file in public/media (mp4 + jpg poster with the same name) */
export const SHOWREEL = { file: "showreel-2026", len: "01:04", fmt: "16:9" };
export const IG = "https://www.instagram.com/reel/";
export const YT = "https://www.youtube.com/watch?v=";
export const CATS: ({ id: string } & L10n)[] = [
 {
  "id": "all",
  "en": "All",
  "pt": "Todos"
 },
 {
  "id": "long",
  "en": "Long-form",
  "pt": "Longos"
 },
 {
  "id": "podcast",
  "en": "Podcast",
  "pt": "Podcast"
 },
 {
  "id": "reels",
  "en": "Reels & Shorts",
  "pt": "Reels e Shorts"
 },
 {
  "id": "trailers",
  "en": "Trailers",
  "pt": "Trailers"
 },
 {
  "id": "colour",
  "en": "Colour",
  "pt": "Cor"
 }
];
export const PROJECTS: Project[] = [
 {
  "id": "alex",
  "cat": "reels",
  "fmt": "1:1",
  "client": "Alex Partridge · ADHD Chatter",
  "thumb": "DfsNIRTCH0l",
  "url": "https://www.instagram.com/reel/DfsNIRTCH0l/",
  "views": 2851362,
  "title": {
   "en": "Illustrated ADHD shorts — RSD, AuDHD, Night Owls",
   "pt": "Shorts ilustrados sobre TDAH — RSD, AuDHD, Night Owls"
  },
  "role": {
   "en": "Edit, painted illustrations, stop motion, captions",
   "pt": "Edição, ilustrações pintadas, stop motion, legendas"
  },
  "desc": {
   "en": "Talking-head clips turned into square shorts with painted, stop-motion illustrations on every key idea. Five shorts in ten days, 2.8 million plays, the biggest at 1.3 million.",
   "pt": "Clipes de celular transformados em shorts quadrados com ilustrações pintadas em stop motion em cada ideia-chave. Cinco shorts em dez dias, 2,8 milhões de plays, o maior com 1,3 milhão."
  }
 },
 {
  "id": "tj",
  "cat": "long",
  "fmt": "16:9",
  "client": "TJ Power",
  "thumb": "yt_0S0aCIoJUl8",
  "url": "https://www.youtube.com/watch?v=0S0aCIoJUl8",
  "views": 6603059,
  "title": {
   "en": "Neuroscience episodes — Dopamine habits, Doomscrolling",
   "pt": "Episódios de neurociência — Dopamina, Doomscrolling"
  },
  "role": {
   "en": "Edit, brain animations, B-roll",
   "pt": "Edição, animações de cérebro, B-roll"
  },
  "desc": {
   "en": "Long-form science episodes with engraved brain animations and B-roll. The two most recent passed 6.6 million views on YouTube.",
   "pt": "Episódios longos de ciência com animações de cérebro em estilo gravura e B-roll. Os dois mais recentes passaram de 6,6 milhões de views no YouTube."
  }
 },
 {
  "id": "nicky-reels",
  "cat": "reels",
  "fmt": "9:16",
  "client": "Nicky Byrne HQ",
  "thumb": "DGkW25wNyIV",
  "url": "https://www.instagram.com/reel/DCtJE-fpeub/",
  "views": 3095344,
  "title": {
   "en": "Podcast clips — Jill Scott, Louis Walsh, Coleen Rooney",
   "pt": "Cortes do podcast — Jill Scott, Louis Walsh, Coleen Rooney"
  },
  "role": {
   "en": "Selects, vertical edit, captions",
   "pt": "Seleção, edição vertical, legendas"
  },
  "desc": {
   "en": "Guest moments from the NBHQ podcast cut for Instagram. Eight clips, 3.1 million plays, the biggest at 1.1 million.",
   "pt": "Momentos dos convidados do podcast NBHQ cortados para o Instagram. Oito cortes, 3,1 milhões de plays, o maior com 1,1 milhão."
  }
 },
 {
  "id": "jsmith-clips",
  "cat": "reels",
  "fmt": "9:16",
  "client": "James Smith · The Problem With",
  "thumb": "DRwRTHeE_5D",
  "url": "https://www.instagram.com/reel/DRwRTHeE-5D/",
  "views": 1881379,
  "title": {
   "en": "The Problem With — Sadia Khan and more",
   "pt": "The Problem With — Sadia Khan e outros"
  },
  "role": {
   "en": "Selects, vertical edit, captions",
   "pt": "Seleção, edição vertical, legendas"
  },
  "desc": {
   "en": "Podcast clips with bold captions for James Smith's show. Four clips, 1.9 million plays.",
   "pt": "Cortes com legendas fortes para o podcast do James Smith. Quatro cortes, 1,9 milhão de plays."
  }
 },
 {
  "id": "hp-trailer",
  "cat": "trailers",
  "fmt": "16:9",
  "client": "High Performance Podcast",
  "thumb": "hpt",
  "url": "",
  "views": 0,
  "title": {
   "en": "Episode trailer — Joe Cole",
   "pt": "Trailer de episódio — Joe Cole"
  },
  "role": {
   "en": "Trailer edit, archive, type, sound",
   "pt": "Edição de trailer, arquivo, tipografia, som"
  },
  "desc": {
   "en": "From a talking-head cut with gaps marked b-roll/vo to a finished trailer: archive footage, kinetic type, music and sound. See the side-by-side at the top of the page.",
   "pt": "De um corte só com a entrevista e lacunas marcadas b-roll/vo até o trailer final: imagens de arquivo, tipografia animada, música e som. Veja a comparação lado a lado no começo da página."
  }
 },
 {
  "id": "jsmith-car",
  "cat": "long",
  "fmt": "16:9",
  "client": "James Smith",
  "thumb": "yt_PewJBWJGvM0",
  "url": "https://www.youtube.com/watch?v=PewJBWJGvM0",
  "views": 84648,
  "title": {
   "en": "Why buying a cool car will actually change your life",
   "pt": "Por que comprar um carro legal muda a sua vida"
  },
  "role": {
   "en": "Story edit, B-roll, graphics",
   "pt": "Edição de história, B-roll, grafismos"
  },
  "desc": {
   "en": "A 16-minute car-series episode for James Smith's YouTube channel.",
   "pt": "Um episódio de 16 minutos da série de carros do canal do James Smith."
  }
 },
 {
  "id": "batch",
  "cat": "reels",
  "fmt": "9:16",
  "client": "Batch LDN × Corduroy, Lowlu",
  "thumb": "DZFw1dSsyb3",
  "url": "https://www.instagram.com/reel/DZFw1dSsyb3/",
  "views": 22106,
  "title": {
   "en": "Brand reels — Corduroy, Lowlu",
   "pt": "Reels de marca — Corduroy, Lowlu"
  },
  "role": {
   "en": "Edit, pacing, sound",
   "pt": "Edição, ritmo, som"
  },
  "desc": {
   "en": "60-second social reels for London brands, cut like small commercials.",
   "pt": "Reels de 60 segundos para marcas de Londres, com cara de pequenos comerciais."
  }
 },
 {
  "id": "revolut",
  "cat": "colour",
  "fmt": "16:9",
  "client": "James Caan · Revolut",
  "thumb": "revolut",
  "url": "",
  "views": 0,
  "title": {
   "en": "Interview grade — raw to final",
   "pt": "Cor de entrevista — do bruto ao final"
  },
  "role": {
   "en": "Colour grade",
   "pt": "Color"
  },
  "desc": {
   "en": "A flat camera file taken to a clean, finished grade with natural skin.",
   "pt": "Um arquivo flat de câmera levado a uma cor limpa e finalizada, com pele natural."
  }
 },
 {
  "id": "oyin-vlogs",
  "cat": "reels",
  "fmt": "9:16",
  "client": "Oyinkro",
  "thumb": "oyin_japan",
  "url": "",
  "views": 0,
  "title": {
   "en": "Vlogs and LinkedIn videos — Japan, The Briefcase Bet",
   "pt": "Vlogs e vídeos de LinkedIn — Japão, The Briefcase Bet"
  },
  "role": {
   "en": "Story edit, captions, grade",
   "pt": "Edição de história, legendas, cor"
  },
  "desc": {
   "en": "Vertical vlogs cut from hours of handheld footage, with captions and a consistent grade.",
   "pt": "Vlogs verticais montados a partir de horas de gravação na mão, com legendas e cor consistente."
  }
 },
 {
  "id": "caan",
  "cat": "podcast",
  "fmt": "16:9",
  "client": "James Caan",
  "thumb": "caan",
  "url": "",
  "views": 0,
  "title": {
   "en": "Full episode + trailer",
   "pt": "Episódio completo + trailer"
  },
  "role": {
   "en": "Multicam edit, trailer",
   "pt": "Edição multicâmera, trailer"
  },
  "desc": {
   "en": "Multicam cut of the full conversation, plus a trailer to launch it.",
   "pt": "Corte multicâmera da conversa completa e um trailer para o lançamento."
  }
 },
 {
  "id": "oyin-grade",
  "cat": "colour",
  "fmt": "9:16",
  "client": "Oyinkro",
  "thumb": "oyin_grade",
  "url": "",
  "views": 0,
  "title": {
   "en": "Japan vlog grade — raw to final",
   "pt": "Cor do vlog do Japão — do bruto ao final"
  },
  "role": {
   "en": "Colour grade",
   "pt": "Color"
  },
  "desc": {
   "en": "Phone and camera footage matched and graded so the whole vlog feels like one film.",
   "pt": "Imagens de celular e câmera igualadas e coloridas para o vlog inteiro parecer um filme só."
  }
 },
 {
  "id": "interview",
  "cat": "podcast",
  "fmt": "16:9",
  "client": "Studio series",
  "thumb": "interview",
  "url": "",
  "views": 0,
  "title": {
   "en": "Studio interview series",
   "pt": "Série de entrevistas em estúdio"
  },
  "role": {
   "en": "Multicam edit, colour",
   "pt": "Edição multicâmera, cor"
  },
  "desc": {
   "en": "Two-camera studio interviews, cut tight and graded clean.",
   "pt": "Entrevistas em estúdio com duas câmeras, com corte enxuto e cor limpa."
  }
 },
 {
  "id": "luther",
  "cat": "long",
  "fmt": "16:9",
  "client": "Luther Wildin",
  "thumb": "yt_zMnNCjuosAA",
  "url": "https://www.youtube.com/watch?v=zMnNCjuosAA",
  "views": 6328,
  "title": {
   "en": "Match day against Leyton Orient — a week in the life of a League 1 footballer",
   "pt": "Dia de jogo contra o Leyton Orient — uma semana na vida de um jogador da League 1"
  },
  "role": {
   "en": "Story edit, music, titles",
   "pt": "Edição de história, música, títulos"
  },
  "desc": {
   "en": "A 30-minute vlog shaped from a week of handheld footage, built around match day.",
   "pt": "Um vlog de 30 minutos montado a partir de uma semana de gravação na mão, com o dia de jogo como clímax."
  }
 }
];
export const OCAT: Record<string, L10n> = {
 "reels": {
  "en": "Reels",
  "pt": "Reels"
 },
 "trailers": {
  "en": "Trailers",
  "pt": "Trailers"
 },
 "episodes": {
  "en": "Full episodes",
  "pt": "Episódios completos"
 },
 "colour": {
  "en": "Colour",
  "pt": "Colorização"
 }
};
export const OWORD: Record<string, L10n> = {
 "reels": {
  "en": "Reels",
  "pt": "Reels"
 },
 "trailers": {
  "en": "Trailers",
  "pt": "Trailers"
 },
 "episodes": {
  "en": "Episodes",
  "pt": "Episódios"
 },
 "colour": {
  "en": "Colour",
  "pt": "Cor"
 }
};
export const ORBIT: OrbitItem[] = [
 {
  "cat": "reels",
  "pid": "alex",
  "img": "DfsNIRTCH0l",
  "sq": 1,
  "src": "media/prev-alex-rsd.mp4"
 },
 {
  "cat": "reels",
  "pid": "nicky-reels",
  "img": "DCtJE_fpeub",
  "v": 1,
  "src": "media/prev-nicky-louis.mp4"
 },
 {
  "cat": "reels",
  "pid": "jsmith-clips",
  "img": "DRwRTHeE_5D",
  "v": 1,
  "src": "media/prev-jsmith-sadia.mp4"
 },
 {
  "cat": "reels",
  "pid": "alex",
  "img": "Df1_r_BirXm",
  "sq": 1,
  "src": "media/prev-alex-audhd.mp4"
 },
 {
  "cat": "reels",
  "pid": "batch",
  "img": "DZFw1dSsyb3",
  "v": 1,
  "src": "media/prev-batch-corduroy.mp4"
 },
 {
  "cat": "trailers",
  "pid": "hp-trailer",
  "img": "hpt",
  "clip": "hpt"
 },
 {
  "cat": "trailers",
  "pid": "caan",
  "img": "caan"
 },
 {
  "cat": "episodes",
  "pid": "tj",
  "img": "yt_0S0aCIoJUl8"
 },
 {
  "cat": "episodes",
  "pid": "jsmith-car",
  "img": "yt_PewJBWJGvM0"
 },
 {
  "cat": "episodes",
  "pid": "luther",
  "img": "yt_zMnNCjuosAA"
 },
 {
  "cat": "colour",
  "pid": "revolut",
  "img": "revolut",
  "raw": "revolut_raw",
  "kind": "wipe",
  "vr": "media/grade-caan-raw.mp4",
  "vf": "media/grade-caan-final.mp4"
 },
 {
  "cat": "colour",
  "pid": "oyin-grade",
  "img": "oyin_grade",
  "raw": "oyin_rawt",
  "kind": "wipe",
  "v": 1,
  "vr": "media/grade-oyin-raw.mp4",
  "vf": "media/grade-oyin-final.mp4"
 }
];
export const POSTS: Post[] = [
 {
  "k": "DfsNIRTCH0l",
  "p": "Instagram",
  "c": "Alex Partridge",
  "t": "RSD is the hardest part of ADHD",
  "v": 1337969,
  "u": "https://www.instagram.com/reel/DfsNIRTCH0l/",
  "sq": 1
 },
 {
  "k": "DgAbEQgtqKq",
  "p": "Instagram",
  "c": "Alex Partridge",
  "t": "RSD, part two",
  "v": 643378,
  "u": "https://www.instagram.com/reel/DgAbEQgtqKq/",
  "sq": 1
 },
 {
  "k": "Df1_r_BirXm",
  "p": "Instagram",
  "c": "Alex Partridge",
  "t": "AuDHD explained",
  "v": 461669,
  "u": "https://www.instagram.com/reel/Df1-r_BirXm/",
  "sq": 1
 },
 {
  "k": "Df1i6m1MH1_",
  "p": "Instagram",
  "c": "Alex Partridge",
  "t": "ADHD people are night owls",
  "v": 270159,
  "u": "https://www.instagram.com/reel/Df1i6m1MH1_/",
  "sq": 1
 },
 {
  "k": "DgGgaWQC7RL",
  "p": "Instagram",
  "c": "Alex Partridge",
  "t": "Every ADHD woman needs to hear this",
  "v": 138187,
  "u": "https://www.instagram.com/reel/DgGgaWQC7RL/",
  "sq": 1
 },
 {
  "k": "yt_0S0aCIoJUl8",
  "p": "YouTube",
  "c": "TJ Power",
  "t": "Neuroscientist Explains: WORST vs BEST Dopamine Habits",
  "v": 5115629,
  "u": "https://www.youtube.com/watch?v=0S0aCIoJUl8"
 },
 {
  "k": "yt_IfgSsgpjAnQ",
  "p": "YouTube",
  "c": "TJ Power",
  "t": "Neuroscientist Explains: Replace Doomscrolling With Video Games",
  "v": 1487430,
  "u": "https://www.youtube.com/watch?v=IfgSsgpjAnQ"
 },
 {
  "k": "DCtJE_fpeub",
  "p": "Instagram",
  "c": "Nicky Byrne HQ",
  "t": "Louis Walsh & Ronan Keating",
  "v": 1129632,
  "u": "https://www.instagram.com/reel/DCtJE-fpeub/",
  "vert": 1
 },
 {
  "k": "DRwRTHeE_5D",
  "p": "Instagram",
  "c": "James Smith",
  "t": "Sadia Khan on The Problem With",
  "v": 551655,
  "u": "https://www.instagram.com/reel/DRwRTHeE-5D/",
  "vert": 1
 },
 {
  "k": "DWTMqhiAVjQ",
  "p": "Instagram",
  "c": "James Smith",
  "t": "High performers and self-sabotage",
  "v": 659422,
  "u": "https://www.instagram.com/reel/DWTMqhiAVjQ/",
  "vert": 1
 },
 {
  "k": "DGkW25wNyIV",
  "p": "Instagram",
  "c": "Nicky Byrne HQ",
  "t": "Jill Scott",
  "v": 545526,
  "u": "https://www.instagram.com/reel/DGkW25wNyIV/",
  "vert": 1
 },
 {
  "k": "DHI_uvWNWmY",
  "p": "Instagram",
  "c": "Nicky Byrne HQ",
  "t": "Coleen Rooney",
  "v": 424945,
  "u": "https://www.instagram.com/reel/DHI_uvWNWmY/",
  "vert": 1
 },
 {
  "k": "DW3BIATEzL2",
  "p": "Instagram",
  "c": "James Smith",
  "t": "James Haskell",
  "v": 377885,
  "u": "https://www.instagram.com/reel/DW3BIATEzL2/",
  "vert": 1
 },
 {
  "k": "DITAjIpNz7z",
  "p": "Instagram",
  "c": "Nicky Byrne HQ",
  "t": "Steve Collins",
  "v": 373682,
  "u": "https://www.instagram.com/reel/DITAjIpNz7z/",
  "vert": 1
 },
 {
  "k": "DVK3Fcrkw_N",
  "p": "Instagram",
  "c": "James Smith",
  "t": "The Problem With",
  "v": 292417,
  "u": "https://www.instagram.com/reel/DVK3Fcrkw-N/",
  "vert": 1
 },
 {
  "k": "DNFrev_tr6G",
  "p": "Instagram",
  "c": "Nicky Byrne HQ",
  "t": "Katie McCabe",
  "v": 218598,
  "u": "https://www.instagram.com/reel/DNFrev_tr6G/",
  "vert": 1
 },
 {
  "k": "DNsFoUX2lpG",
  "p": "Instagram",
  "c": "Nicky Byrne HQ",
  "t": "Bertie Ahern",
  "v": 210710,
  "u": "https://www.instagram.com/reel/DNsFoUX2lpG/",
  "vert": 1
 },
 {
  "k": "DByCGdVtsHW",
  "p": "Instagram",
  "c": "Nicky Byrne HQ",
  "t": "Michael Flatley",
  "v": 115338,
  "u": "https://www.instagram.com/reel/DByCGdVtsHW/",
  "vert": 1
 },
 {
  "k": "yt_PewJBWJGvM0",
  "p": "YouTube",
  "c": "James Smith",
  "t": "Why buying a cool car will actually change your life",
  "v": 84648,
  "u": "https://www.youtube.com/watch?v=PewJBWJGvM0"
 },
 {
  "k": "yt_zMnNCjuosAA",
  "p": "YouTube",
  "c": "Luther Wildin",
  "t": "Match day against Leyton Orient",
  "v": 6328,
  "u": "https://www.youtube.com/watch?v=zMnNCjuosAA"
 },
 {
  "k": "DBvjSFqtIPW",
  "p": "Instagram",
  "c": "Nicky Byrne HQ",
  "t": "Michael Flatley — teaser",
  "v": 76913,
  "u": "https://www.instagram.com/reel/DBvjSFqtIPW/",
  "vert": 1
 },
 {
  "k": "DZFw1dSsyb3",
  "p": "Instagram",
  "c": "Batch LDN × Corduroy",
  "t": "The Batch Hackney set",
  "v": 11912,
  "u": "https://www.instagram.com/reel/DZFw1dSsyb3/",
  "vert": 1
 },
 {
  "k": "DYXRgXZMC5R",
  "p": "Instagram",
  "c": "Batch LDN × Lowlu",
  "t": "Members event at Lowlu",
  "v": 10194,
  "u": "https://www.instagram.com/reel/DYXRgXZMC5R/",
  "vert": 1
 }
];
/** post key -> file name in public/media (mp4 + jpg poster) */
export const MEDIA: Record<string, string> = {
 "DfsNIRTCH0l": "alex-rsd-1",
 "DgAbEQgtqKq": "alex-rsd-2",
 "Df1_r_BirXm": "alex-audhd",
 "Df1i6m1MH1_": "alex-nightowls",
 "DgGgaWQC7RL": "alex-woman",
 "DRwRTHeE_5D": "jsmith-sadia",
 "DCtJE_fpeub": "nicky-louis",
 "DGkW25wNyIV": "nicky-jill",
 "DHI_uvWNWmY": "nicky-coleen",
 "DZFw1dSsyb3": "batch-corduroy",
 "DYXRgXZMC5R": "batch-lowlu"
};
/** project id -> [file, title] videos playable in the lightbox */
export const PMEDIA: Record<string, [string, string][]> = {
 "alex": [
  [
   "alex-rsd-1",
   "RSD is the hardest part of ADHD"
  ],
  [
   "alex-rsd-2",
   "RSD, part two"
  ],
  [
   "alex-audhd",
   "AuDHD explained"
  ],
  [
   "alex-nightowls",
   "ADHD people are night owls"
  ],
  [
   "alex-woman",
   "Every ADHD woman needs to hear this"
  ]
 ],
 "nicky-reels": [
  [
   "nicky-louis",
   "Louis Walsh & Ronan Keating"
  ],
  [
   "nicky-jill",
   "Jill Scott"
  ],
  [
   "nicky-coleen",
   "Coleen Rooney"
  ]
 ],
 "jsmith-clips": [
  [
   "jsmith-sadia",
   "Sadia Khan on The Problem With"
  ]
 ],
 "batch": [
  [
   "batch-corduroy",
   "Corduroy — The Batch Hackney set"
  ],
  [
   "batch-lowlu",
   "Lowlu — members event"
  ]
 ],
 "oyin-vlogs": [
  [
   "oyin-japan-final",
   "Japan vlog"
  ],
  [
   "oyin-hero",
   "Hero video"
  ],
  [
   "oyin-briefcase",
   "The Briefcase Bet — day 2"
  ],
  [
   "oyin-talking",
   "Talking head — GTM"
  ]
 ],
 "hp-trailer": [
  [
   "hp-final",
   "Episode trailer — Joe Cole"
  ]
 ],
 "oyin-grade": [
  [
   "grade-oyin-final",
   "Japan vlog — graded"
  ]
 ]
};
export const FEED: Post[] = POSTS.filter((x) => x.vert).slice(0, 7).concat(POSTS.filter((x) => x.k === "DZFw1dSsyb3"));
export type KitItem = { h?: L10n; n?: string; x?: string; r?: L10n; d?: L10n };
export const KIT: KitItem[] = [
 {
  "h": {
   "en": "Editing and design",
   "pt": "Edição e design"
  }
 },
 {
  "n": "Premiere Pro",
  "r": {
   "en": "Edit",
   "pt": "Edição"
  },
  "d": {
   "en": "Story edits, multicam podcasts, sound and Lumetri colour.",
   "pt": "Edição de história, podcasts multicâmera, som e cor no Lumetri."
  }
 },
 {
  "n": "After Effects",
  "r": {
   "en": "Motion",
   "pt": "Motion"
  },
  "d": {
   "en": "Titles, lower thirds, maps and animated UI screens.",
   "pt": "Títulos, lower thirds, mapas e telas animadas."
  }
 },
 {
  "n": "CapCut",
  "r": {
   "en": "Social",
   "pt": "Social"
  },
  "d": {
   "en": "Fast vertical cuts and auto captions for Reels, Shorts and TikTok.",
   "pt": "Cortes verticais rápidos e legendas automáticas para Reels, Shorts e TikTok."
  }
 },
 {
  "n": "Canva",
  "r": {
   "en": "Design",
   "pt": "Design"
  },
  "d": {
   "en": "Thumbnails, cover frames and quick brand assets.",
   "pt": "Thumbnails, capas e peças rápidas de marca."
  }
 },
 {
  "h": {
   "en": "AI and code",
   "pt": "IA e código"
  }
 },
 {
  "n": "Motion.so",
  "r": {
   "en": "AI video",
   "pt": "Vídeo com IA"
  },
  "d": {
   "en": "AI-assisted animation and visuals when an edit needs extra pieces fast.",
   "pt": "Animações e visuais com IA quando a edição precisa de peças extras rápido."
  }
 },
 {
  "n": "Claude Code",
  "r": {
   "en": "Automation",
   "pt": "Automação"
  },
  "d": {
   "en": "My own skills that turn transcripts into Premiere XML rough cuts, captions and chapter lists.",
   "pt": "Skills próprias que transformam transcrições em primeiros cortes em XML para o Premiere, legendas e capítulos."
  }
 },
 {
  "n": "Claude",
  "x": "+ HyperFrames + Remotion",
  "r": {
   "en": "Code-built motion",
   "pt": "Motion em código"
  },
  "d": {
   "en": "Animations written in code and rendered into the edit: location cards, route maps, phone screens, brain diagrams.",
   "pt": "Animações escritas em código e renderizadas para a edição: cards de local, mapas de rota, telas de celular, cérebros ilustrados."
  }
 }
];
/* ============ END OF CONTENT ============ */

export type Track = { id: string; k: string; name: L10n; sub: L10n; clips: [number, L10n][]; d: [L10n, L10n][] };
export const TRACKS: Track[] = [
 {
  "id": "V1",
  "k": "v",
  "name": {
   "en": "Long-form YouTube",
   "pt": "YouTube longo"
  },
  "sub": {
   "en": "Retention-paced episodes",
   "pt": "Episódios com ritmo de retenção"
  },
  "clips": [
   [
    2,
    {
     "en": "Cold open",
     "pt": "Abertura"
    }
   ],
   [
    4,
    {
     "en": "Story beats",
     "pt": "Arco da história"
    }
   ],
   [
    3,
    {
     "en": "B-roll",
     "pt": "B-roll"
    }
   ],
   [
    2,
    {
     "en": "Chapters",
     "pt": "Capítulos"
    }
   ]
  ],
  "d": [
   [
    {
     "en": "Deliverables",
     "pt": "Entregas"
    },
    {
     "en": "Full episode, thumbnail moments, chapters list",
     "pt": "Episódio completo, momentos para thumbnail, lista de capítulos"
    }
   ],
   [
    {
     "en": "Typical length",
     "pt": "Duração típica"
    },
    {
     "en": "8 to 40 minutes",
     "pt": "8 a 40 minutos"
    }
   ]
  ]
 },
 {
  "id": "V2",
  "k": "g",
  "name": {
   "en": "Reels & Shorts",
   "pt": "Reels e Shorts"
  },
  "sub": {
   "en": "Hooks, captions, loops",
   "pt": "Ganchos, legendas, loops"
  },
  "clips": [
   [
    1,
    {
     "en": "Hook 0–3s",
     "pt": "Gancho 0–3s"
    }
   ],
   [
    3,
    {
     "en": "Animated captions",
     "pt": "Legendas animadas"
    }
   ],
   [
    2,
    {
     "en": "Loop ending",
     "pt": "Final em loop"
    }
   ]
  ],
  "d": [
   [
    {
     "en": "Deliverables",
     "pt": "Entregas"
    },
    {
     "en": "9:16 cuts with burned-in captions and cover frame",
     "pt": "Cortes 9:16 com legenda aplicada e capa"
    }
   ],
   [
    {
     "en": "Typical length",
     "pt": "Duração típica"
    },
    {
     "en": "15 to 90 seconds",
     "pt": "15 a 90 segundos"
    }
   ]
  ]
 },
 {
  "id": "V3",
  "k": "v",
  "name": {
   "en": "Podcast & multicam",
   "pt": "Podcast e multicâmera"
  },
  "sub": {
   "en": "Clean hand-offs, tight dialogue",
   "pt": "Trocas limpas, diálogo enxuto"
  },
  "clips": [
   [
    3,
    {
     "en": "Multicam switch",
     "pt": "Troca de câmera"
    }
   ],
   [
    2,
    {
     "en": "J / L cuts",
     "pt": "Cortes J / L"
    }
   ],
   [
    3,
    {
     "en": "Highlight clips",
     "pt": "Cortes de destaque"
    }
   ]
  ],
  "d": [
   [
    {
     "en": "Deliverables",
     "pt": "Entregas"
    },
    {
     "en": "Full episode plus highlight clips",
     "pt": "Episódio completo e cortes de destaque"
    }
   ],
   [
    {
     "en": "Typical length",
     "pt": "Duração típica"
    },
    {
     "en": "30 to 120 minutes",
     "pt": "30 a 120 minutos"
    }
   ]
  ]
 },
 {
  "id": "V4",
  "k": "g",
  "name": {
   "en": "Trailers & teasers",
   "pt": "Trailers e teasers"
  },
  "sub": {
   "en": "Rhythm, sound hits, titles",
   "pt": "Ritmo, impactos, cartelas"
  },
  "clips": [
   [
    2,
    {
     "en": "Build-up",
     "pt": "Construção"
    }
   ],
   [
    1,
    {
     "en": "Hit",
     "pt": "Impacto"
    }
   ],
   [
    2,
    {
     "en": "Title cards",
     "pt": "Cartelas"
    }
   ],
   [
    1,
    {
     "en": "Button",
     "pt": "Fecho"
    }
   ]
  ],
  "d": [
   [
    {
     "en": "Deliverables",
     "pt": "Entregas"
    },
    {
     "en": "Trailer, teaser and social cut-downs",
     "pt": "Trailer, teaser e versões curtas para redes"
    }
   ],
   [
    {
     "en": "Typical length",
     "pt": "Duração típica"
    },
    {
     "en": "30 seconds to 2 minutes",
     "pt": "30 segundos a 2 minutos"
    }
   ]
  ]
 },
 {
  "id": "V5",
  "k": "v",
  "name": {
   "en": "Institutional & educational",
   "pt": "Institucional e educativo"
  },
  "sub": {
   "en": "Clear, on-brand, accessible",
   "pt": "Claro, alinhado à marca, acessível"
  },
  "clips": [
   [
    3,
    {
     "en": "Interviews",
     "pt": "Entrevistas"
    }
   ],
   [
    2,
    {
     "en": "Graphics",
     "pt": "Gráficos"
    }
   ],
   [
    2,
    {
     "en": "Subtitles",
     "pt": "Legendas"
    }
   ]
  ],
  "d": [
   [
    {
     "en": "Deliverables",
     "pt": "Entregas"
    },
    {
     "en": "Brand film, course modules, subtitle files",
     "pt": "Filme de marca, módulos de curso, arquivos de legenda"
    }
   ],
   [
    {
     "en": "Typical length",
     "pt": "Duração típica"
    },
    {
     "en": "2 to 15 minutes",
     "pt": "2 a 15 minutos"
    }
   ]
  ]
 },
 {
  "id": "FX",
  "k": "g",
  "name": {
   "en": "Motion graphics",
   "pt": "Motion graphics"
  },
  "sub": {
   "en": "After Effects animation",
   "pt": "Animação no After Effects"
  },
  "clips": [
   [
    2,
    {
     "en": "Animated cards",
     "pt": "Cards animados"
    }
   ],
   [
    2,
    {
     "en": "Lower thirds",
     "pt": "Lower thirds"
    }
   ],
   [
    3,
    {
     "en": "Maps & UI screens",
     "pt": "Mapas e telas"
    }
   ]
  ],
  "d": [
   [
    {
     "en": "Deliverables",
     "pt": "Entregas"
    },
    {
     "en": "Graphics placed in the edit, or as separate files",
     "pt": "Gráficos aplicados na edição ou em arquivos separados"
    }
   ],
   [
    {
     "en": "Typical length",
     "pt": "Duração típica"
    },
    {
     "en": "Per video",
     "pt": "Por vídeo"
    }
   ]
  ]
 }
];
export const STEPS: { tc: string; en: [string, string]; pt: [string, string] }[] = [
 {
  "tc": "00:00",
  "en": [
   "Brief",
   "Goal, audience, platform and references."
  ],
  "pt": [
   "Briefing",
   "Objetivo, público, plataforma e referências."
  ]
 },
 {
  "tc": "00:12",
  "en": [
   "Selects",
   "Finding the moments worth keeping."
  ],
  "pt": [
   "Seleção",
   "Encontrar os momentos que valem a pena."
  ]
 },
 {
  "tc": "00:36",
  "en": [
   "Rough cut",
   "Story and rhythm first, polish later."
  ],
  "pt": [
   "Primeiro corte",
   "História e ritmo primeiro, acabamento depois."
  ]
 },
 {
  "tc": "01:04",
  "en": [
   "Polish",
   "Motion, captions, sound and colour."
  ],
  "pt": [
   "Acabamento",
   "Motion, legendas, som e cor."
  ]
 },
 {
  "tc": "01:30",
  "en": [
   "Deliver",
   "Exports for every platform, on time."
  ],
  "pt": [
   "Entrega",
   "Exportações para cada plataforma, no prazo."
  ]
 }
];
export const CRAFT: Record<"en" | "pt", string[]> = {
 "en": [
  "Multicam",
  "Pacing & story",
  "Animated captions",
  "B-roll",
  "Sound design",
  "YouTube chapters"
 ],
 "pt": [
  "Multicâmera",
  "Ritmo e história",
  "Legendas animadas",
  "B-roll",
  "Design de som",
  "Capítulos do YouTube"
 ]
};
export const MARQUEE: Record<"en" | "pt", string[]> = {
 "en": [
  "Long-form YouTube",
  "Podcast & multicam",
  "Reels & Shorts",
  "Trailers",
  "Colour grading",
  "Ads & motion"
 ],
 "pt": [
  "YouTube longo",
  "Podcast e multicâmera",
  "Reels e Shorts",
  "Trailers",
  "Color grading",
  "Anúncios e motion"
 ]
};
export const AB: { t: L10n; v: string; raw: string; fin: string; u: string }[] = [
 {
  "t": {
   "en": "Night owls",
   "pt": "Night owls"
  },
  "v": "270K",
  "raw": "alex-raw-nightowls",
  "fin": "alex-nightowls",
  "u": "https://www.instagram.com/reel/Df1i6m1MH1_/"
 },
 {
  "t": {
   "en": "RSD, part two",
   "pt": "RSD, parte dois"
  },
  "v": "643K",
  "raw": "alex-raw-rsd2",
  "fin": "alex-rsd-2",
  "u": "https://www.instagram.com/reel/DgAbEQgtqKq/"
 }
];
export const UNDER_STEPS: { n: number; tag: string; nav: L10n; lab: L10n; d: L10n }[] = [
 {
  "n": 0,
  "tag": "V1",
  "nav": {
   "en": "Recording",
   "pt": "Gravação"
  },
  "lab": {
   "en": "cuts, so far",
   "pt": "cortes, por enquanto"
  },
  "d": {
   "en": "TJ films himself at home: one camera, straight to lens. Before cutting anything, I listen to the whole take to find the idea behind each sentence.",
   "pt": "O TJ grava sozinho em casa: uma câmera, falando direto. Antes de cortar qualquer coisa, eu ouço a gravação inteira para achar a ideia por trás de cada frase."
  }
 },
 {
  "n": 365,
  "tag": "V1",
  "nav": {
   "en": "The cut",
   "pt": "O corte"
  },
  "lab": {
   "en": "cuts on the A-roll",
   "pt": "cortes no A-roll"
  },
  "d": {
   "en": "I cut for clarity, not just for pauses. J-cuts and other split edits let one thought pull the next, so the science lands the first time.",
   "pt": "Corto para deixar claro, não só para tirar pausa. J-cuts e outros cortes fazem uma ideia puxar a próxima, para a ciência ser entendida de primeira."
  }
 },
 {
  "n": 167,
  "tag": "V2",
  "nav": {
   "en": "B-roll",
   "pt": "B-roll"
  },
  "lab": {
   "en": "B-roll shots",
   "pt": "planos de B-roll"
  },
  "d": {
   "en": "I pick B-roll by vocabulary: the shot closest to the word TJ is saying, taken from the footage he films around his own home.",
   "pt": "Escolho o B-roll pelo vocabulário: a cena mais próxima da palavra que o TJ está dizendo, tirada do material que ele grava na própria casa."
  }
 },
 {
  "n": 86,
  "tag": "V3–V6",
  "nav": {
   "en": "Graphics",
   "pt": "Gráficos"
  },
  "lab": {
   "en": "graphics and animations",
   "pt": "gráficos e animações"
  },
  "d": {
   "en": "Brain animations built from our anatomy base and animated by hand, kept true to the science. Plus chapter cards, highlighter text and lists that reveal what sits beneath.",
   "pt": "Animações de cérebro feitas a partir da nossa base de anatomia e animadas na mão, fiéis à ciência. E mais capítulos, efeito marca-texto e listas que revelam o que está por baixo."
  }
 },
 {
  "n": 89,
  "tag": "A2–A4",
  "nav": {
   "en": "Sound",
   "pt": "Som"
  },
  "lab": {
   "en": "music and SFX cues",
   "pt": "entradas de música e efeitos"
  },
  "d": {
   "en": "Every client has their own sound palette. I choose each effect and music bed by hand so the video sounds like TJ, not like a template.",
   "pt": "Cada cliente tem a sua própria paleta de som. Escolho cada efeito e cada trilha na mão, para o vídeo soar como o TJ, não como um template."
  }
 },
 {
  "n": -1,
  "tag": "Export",
  "nav": {
   "en": "Export",
   "pt": "Export"
  },
  "lab": {
   "en": "views on YouTube",
   "pt": "views no YouTube"
  },
  "d": {
   "en": "21 minutes, 1,071 clips on 10 tracks, every one placed by hand. That is the work under the video.",
   "pt": "21 minutos, 1.071 clipes em 10 trilhas, cada um colocado na mão. Esse é o trabalho por baixo do vídeo."
  }
 }
];
