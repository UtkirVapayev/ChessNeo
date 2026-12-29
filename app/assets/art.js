/* ChessNeo uchun chizilgan donalar va belgilar */
var ART = (function () {
  var base = '<path d="M24 90 Q24 80 33 78 H67 Q76 80 76 90 Z"/>';
  var body = {
    1: '<path d="M38 78 Q46 66 43 52 H57 Q54 66 62 78 Z"/><path d="M35 52 Q35 46 41 46 H59 Q65 46 65 52 Z"/><circle cx="50" cy="34" r="13"/>',
    2: '<path d="M31 78 C30 62 44 57 46 46 C39 49 34 55 27 54 C20 52 19 45 23 40 L35 25 L36 11 L47 19 C68 20 78 42 72 78 Z"/><path class="ln" d="M57 29 C66 38 67 52 64 66"/><circle class="dot" cx="41" cy="31" r="3.2"/>',
    3: '<path d="M36 78 Q44 68 43 58 H57 Q56 68 64 78 Z"/><path d="M34 58 Q34 52 40 52 H60 Q66 52 66 58 Z"/><path d="M50 14 C54 24 68 30 66 42 Q64 52 50 52 Q36 52 34 42 C32 30 46 24 50 14 Z"/><path class="ln" d="M50 29 V43 M43 36 H57"/>',
    4: '<path d="M33 78 L37 40 H63 L67 78 Z"/><path d="M28 18 H38 V25 H45 V18 H55 V25 H62 V18 H72 V34 Q72 40 66 40 H34 Q28 40 28 34 Z"/><path class="ln" d="M44 76 V60 Q44 54 50 49 Q56 54 56 60 V76"/>',
    5: '<path d="M33 78 Q38 68 34 58 H66 Q62 68 67 78 Z"/><path d="M34 58 L20 28 L36 40 L38 20 L50 38 L62 20 L64 40 L80 28 L66 58 Z"/><circle cx="20" cy="25" r="5"/><circle cx="38" cy="16" r="5"/><circle cx="62" cy="16" r="5"/><circle cx="80" cy="25" r="5"/>',
    6: '<path d="M33 78 Q38 70 35 62 H65 Q62 70 67 78 Z"/><path d="M35 62 C16 52 20 32 34 32 Q44 32 50 44 Q56 32 66 32 C80 32 84 52 65 62 Z"/><path d="M46 38 V24 H38 V16 H46 V8 H54 V16 H62 V24 H54 V38 L50 44 Z"/>'
  };
  function piece(p) { return '<svg viewBox="0 0 100 100" class="pc ' + (p > 0 ? 'w' : 'b') + '">' + body[Math.abs(p)] + base + '</svg>'; }
  var I = {
    play: '<path d="M7 20h10M8 20l1-9h6l1 9M7 4h2v2h2V4h2v2h2V4h2v5l-2 2H9L7 9z"/>',
    story: '<path d="M9 3h6M12 3v3M8 9l-2 9h12l-2-9zM8 9a4 4 0 018 0M5 21h14M12 12v3"/>', learn: '<path d="M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14"/>', shop: '<path d="M8 4L3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 01-8 0z"/>', coin: '<circle cx="12" cy="12" r="9"/><path d="M12 7l1.5 3.2 3.5.4-2.600 2.400.7 3.500L12 14.800 8.900 16.500l.7-3.500L7 10.600l3.500-.4z"/>', lock: '<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3"/>',
    puzzle: '<path d="M12 3l2.6 3.4L19 6l-.4 4.4L22 13l-3.4 2.6L19 20l-4.4-.4L12 23l-2.6-3.4L5 20l.4-4.4L2 13l3.4-2.6L5 6l4.4.4z" transform="translate(0 -1)"/><circle cx="12" cy="12" r="2.6"/>',
    stats: '<path d="M4 20V11M10 20V4M16 20v-7M21 20H3"/>',
    set: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>',
    back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', first: '<path d="M18 5l-7 7 7 7M6 5v14"/>', last: '<path d="M6 5l7 7-7 7M18 5v14"/>',
    flip: '<path d="M7 20V5M3 9l4-4 4 4M17 4v15M13 15l4 4 4-4"/>', undo: '<path d="M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3"/>',
    hint: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.6 10.8c.6.5.6 1.2.6 1.2h6s0-.7.6-1.2A6 6 0 0012 3z"/>', flag: '<path d="M5 21V4h12l-2.5 4L17 12H5"/>',
    share: '<path d="M12 15V3M8 7l4-4 4 4M5 13v7h14v-7"/>', again: '<path d="M20 11a8 8 0 10-2.3 6.3M20 4v7h-7"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" class="ic" aria-hidden="true">' + I[n] + '</svg>'; }
  /* Sakkiz qirrali girih yulduzi */
  function star(cx, cy, r) { var s = ''; for (var i = 0; i < 16; i++) { var a = Math.PI * i / 8, q = i % 2 ? r * .765 : r; s += (i ? 'L' : 'M') + (cx + q * Math.sin(a)).toFixed(1) + ' ' + (cy - q * Math.cos(a)).toFixed(1); } return s + 'Z'; }
  function logo() { return '<svg viewBox="0 0 100 100" class="logo" aria-hidden="true"><path class="st" d="' + star(50, 50, 48) + '"/><g transform="translate(20 17) scale(.6)">' + body[4] + base + '</g></svg>'; }
  return { piece: piece, icon: icon, logo: logo, star: star, body: body, base: base };
})();
