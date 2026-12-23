DATA.vasanth = [
{"k": "vasanth", "d": "2026-12", "t": "Chess competition: cash prize of Rs. 2,000", "p": "Won a cash prize of Rs. 2,000 in the chess competition conducted by VIT Bhopal on December 8, 2026. Received the certificate and cheque from Tamil Nadu's School Education Minister, Rajmohan Arumugam, and VIT University Founder, Dr. G. Viswanathan.", "imgs": [159], "v": "photos/chess-2026.mp4"},
{"k": "vasanth", "d": "2025-06", "t": "Roll ball district selection: Gold", "p": "Vellore District Level Roll Ball Championship 2025-26, 29 June 2025", "imgs": [146, 122, 121]},
{"k": "vasanth", "d": "2025-04", "t": "Roll ball: Third place", "p": "Tamilnadu Open State Rollball Championship 2025, Dindigul, 28 and 29 April 2025", "imgs": [123, 145, 144, 124]},
{"k": "vasanth", "d": "2023-08", "t": "Speed skating medal", "p": "Vellore District speed skating competition, 27 August 2023", "imgs": [129, 128, 127]},
{"k": "vasanth", "d": "2023", "t": "State roll ball championship", "p": "10th Mini and 11th Junior and Senior Tamilnadu State Roll Ball Championship 2022-23", "imgs": [126]},
{"k": "vasanth", "d": "2022-06", "t": "Yoga Maha Utsav, 2022", "p": "International Yoga Day celebration, 19 June 2022", "imgs": [125, 139]}
];
// shows the video under any achievement that has one
addEventListener('load', () => list('vasanth').forEach((x, i) => {
  if (!x.v) return;
  const v = document.createElement('video');
  v.controls = true; v.playsInline = true; v.preload = 'metadata'; v.src = x.v + '#t=0.1';
  v.setAttribute('aria-label', 'Video: ' + x.t);
  v.style.cssText = 'display:block;width:100%;margin-top:18px;border-radius:6px;background:#000';
  document.querySelectorAll('#vasanth .feat article')[i].lastElementChild.append(v);
}));
DATA.album = [
{"k": "album", "d": "", "t": "Aliyar, 1 January 2021", "p": "", "imgs": [130]},
{"k": "album", "d": "", "t": "Isha, 3 January 2021", "p": "", "imgs": [131]},
{"k": "album", "d": "", "t": "1 February 2021", "p": "", "imgs": [132]},
{"k": "album", "d": "", "t": "7 March 2021", "p": "", "imgs": [133]},
{"k": "album", "d": "", "t": "11 June 2021", "p": "", "imgs": [134]},
{"k": "album", "d": "", "t": "9 December 2021", "p": "", "imgs": [135]},
{"k": "album", "d": "", "t": "Coimbatore, 24 March 2022", "p": "", "imgs": [142]},
{"k": "album", "d": "", "t": "27 March 2022", "p": "", "imgs": [136]},
{"k": "album", "d": "", "t": "3 April 2022", "p": "", "imgs": [137]},
{"k": "album", "d": "", "t": "Kookyland, Coimbatore, 24 April 2022", "p": "", "imgs": [138]},
{"k": "album", "d": "", "t": "Sunbeam, 11 August 2022", "p": "", "imgs": [140]},
{"k": "album", "d": "", "t": "Vellore Fort", "p": "", "imgs": [141]},
{"k": "album", "d": "", "t": "Yelagiri", "p": "", "imgs": [143]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [147]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [148]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [149]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [150]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [151]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [152]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [153]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [154]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [155]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [156]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [157]},
{"k": "album", "d": "", "t": "", "p": "", "imgs": [158]}
];
