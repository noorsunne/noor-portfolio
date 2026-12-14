/* Reusable character. NoorCharacter(pose) returns SVG markup (200 x 360 box).
   Poses: idle, walk, wave, type, read, celebrate, bye (animated in styles.css). */
window.NoorCharacter = function (pose) {
  const skin = "#f1c4a2", shade = "#dfa883", hair = "#231a1c", hi = "#46333a",
        velvet = "#221d27", red = "#b3202e", lip = "#d9494a", trouser = "#322b3a";
  const limb = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  const leg = (s, x) => `<g class="thigh ${s}">${limb(`M${x} 218V274`, trouser, 23)}
    <g class="shin ${s}">${limb(`M${x} 274V332`, trouser, 19)}
    <path d="M${x-11} 340q0-11 11-11t11 11q0 6-11 6t-11-6z" fill="${velvet}"/></g></g>`;
  const arm = (s, sx, ex, wx) => `<g class="upper ${s}">${limb(`M${sx} 130L${ex} 175`, velvet, 18)}
    <g class="fore ${s}">${limb(`M${ex} 175L${wx} 214`, velvet, 15)}<circle cx="${wx}" cy="222" r="7.5" fill="${skin}"/></g></g>`;
  const eye = x => `<g class="eye"><path d="M${x-8} 72q8-8 16 0q-8 6-16 0z" fill="#fff"/><circle cx="${x}" cy="71.500" r="3.800" fill="#5a3524"/><circle cx="${x+1.300}" cy="70" r="1.200" fill="#fff"/><path d="M${x-9} 72q9-10 18-1" stroke="${hair}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  const rose = x => `<circle cx="${x}" cy="89" r="5.500" fill="${red}"/><path d="M${x-2.500} 89a2.500 2.500 0 1 1 3 2.500" stroke="#f07a7a" fill="none"/>`;
  return `<g class="nf" data-pose="${pose || "idle"}"><g class="body">
  <path class="hairback" d="M100 28C62 28 60 62 60 94c0 26-12 34-9 56 2 18 12 18 10 34 14 2 26-8 29-22h30c2 22 16 36 36 33-6-12 8-18 4-36-4-17-17-23-17-47 0-40-4-84-43-84z" fill="${hair}"/>
  ${leg("l",87)}${leg("r",113)}
  <g class="top">
    <path d="M91 96h18v24q-9 10-18 0z" fill="${shade}"/>
    <path d="M70 128q10-14 22-14l8 18 8-18q12 0 22 14l-7 94q-23 8-46 0z" fill="${velvet}"/>
    <path d="M92 114l8 34 8-34q-8 7-16 0z" fill="${red}"/>
    <path d="M91 112l-12 8 15 18 5-9zM109 112l12 8-15 18-5-9z" fill="#3b343f"/>
    <g fill="#d9d6de"><circle cx="87" cy="123" r="2.300"/><circle cx="91" cy="128" r="2"/><circle cx="113" cy="123" r="2.300"/><circle cx="109" cy="128" r="2"/></g>
    <g class="head">
      <ellipse cx="69" cy="78" rx="5" ry="8" fill="${skin}"/><ellipse cx="131" cy="78" rx="5" ry="8" fill="${skin}"/>
      <path d="M70 66c0-22 13-32 30-32s30 10 30 32c0 27-17 44-30 44S70 93 70 66z" fill="${skin}"/>
      <ellipse cx="81" cy="86" rx="6" ry="3.500" fill="#ee9a8b" opacity=".45"/><ellipse cx="119" cy="86" rx="6" ry="3.500" fill="#ee9a8b" opacity=".45"/>
      <path d="M78 63q9-6 17-1M105 62q9-5 17 1" stroke="${hair}" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${eye(87)}${eye(113)}
      <path d="M101 75q3 9 1 10l-4 1" stroke="${shade}" stroke-width="1.600" fill="none" stroke-linecap="round"/>
      <path d="M90 94q5-4 10-1q5-3 10 0q-4 9-11 8q-6 0-9-7z" fill="${lip}"/><path d="M90 94q10 3 20-1" stroke="#a82f36" fill="none"/>
      <path d="M84 36C66 42 63 62 65 90c4-9 3-20 7-27 10-3 21-13 26-26z" fill="${hair}"/>
      <path d="M84 36c14-12 38-8 45 10 7 17 1 33 8 49-12-5-15-18-14-33-15-3-30-12-35-24z" fill="${hair}"/>
      <path d="M97 36c8 12 18 18 28 22" stroke="${hi}" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${rose(68)}${rose(132)}
    </g>
    <path d="M124 62c14 20 6 38 17 56 10 17-2 28 7 46-17 5-31-10-29-28 2-16 14-22 8-40-3-10-6-22-3-34z" fill="${hair}"/>
    <path d="M129 98c8 16-9 27-2 46M137 122c7 13-4 21 4 34" stroke="${hi}" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${arm("l",76,68,65)}${arm("r",124,132,135)}
    <g class="book"><path d="M66 154q18-8 34 2q16-10 34-2v36q-18-7-34 2q-16-9-34-2z" fill="${red}"/><path d="M71 156q15-5 29 3q14-8 29-3v28q-15-4-29 3q-14-7-29-3z" fill="#fdf8f0"/><path d="M100 159v28M77 165l17 3M77 173l17 3M106 168l17-3M106 176l17-3" stroke="#b9aeb8" stroke-width="1.500"/><circle cx="68" cy="178" r="7" fill="${skin}"/><circle cx="132" cy="178" r="7" fill="${skin}"/></g>
  </g></g></g>`;
};
