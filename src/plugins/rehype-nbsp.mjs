// A line that starts with a dash, or splits a number from its unit, its month,
// its thousands, the noun it orders (7. klasse) or the rest of a phone number,
// reads as broken. text-wrap
// (global.css) only picks where lines break, so the glue sits in the text: a
// no-break space before every dash and inside these groups, in every element
// and in the HTML a content file writes by hand, such as the FAQ <summary>.
const RULES = [
  [/ ([–—])/g, ' $1'],
  [/(\d) (?=\d)/g, '$1 '],
  [/(\d) (?=(?:kr|cm|mm|minutter|måneder|måned|år)(?![\wæøå]))/g, '$1 '],
  [/(\d\.?) (?=(?:januar|februar|mars|april|mai|juni|juli|august|september|oktober|november|desember)(?![\wæøå]))/g, '$1 '],
  [/\b(\d{1,2}\.) (?=[a-zæøå])/g, '$1 '],
  [/\b(ca\.?) (?=\d)/g, '$1 '],
];

// A line that ends on the first word of a new sentence ("... you buy. See") reads
// as broken too. The first three words stay together as far as they fit in 22
// letters, since a phone's line holds about 40. A word never holds a "<", so the
// spaces inside a tag in a string are left alone. A source line may end anywhere,
// so a newline counts as a space.
const OPENING = /([.!?]["'”»)]*[ \n]+)(["'“«(]*[A-ZÆØÅ][^\s<]*)[ \n]+(?:([^\s<]+)[ \n]+(?=([^\s<]*)))?/g;
const MAX_OPENING = 22;
const tieOpening = (all, end, first, second, third) => {
  // A browser may break between a hyphen and a no-break space, so the space would
  // open the next line ("Mat- og drikkesalg").
  if (first.endsWith('-')) return all;
  if (second === undefined) return `${end}${first}\u00a0`;
  if (first.length + second.length + 1 > MAX_OPENING) return all;
  const fits = third && first.length + second.length + third.length + 2 <= MAX_OPENING;
  return `${end}${first}\u00a0${second}${fits ? '\u00a0' : ' '}`;
};

// A footer line or a caption keeps each short sentence whole. Longer text breaks
// where it must: moving a whole sentence down there leaves a hole.
const SENTENCE = /[^\s<>][^<>]*?[.!?]["'”»)]*(?=\s+["'“«(]*[A-ZÆØÅ]|\s*$)/g;
const SHORT_TEXT = 120;
const SHORT_SENTENCE = 30;
const tieShort = (text) => {
  if (text.trim().length > SHORT_TEXT || (text.match(SENTENCE) ?? []).length < 2) return text;
  return text.replace(SENTENCE, (s) => (s.length > SHORT_SENTENCE ? s : s.replace(/[ \n]+/g, '\u00a0')));
};

const RAW = new Set(['code', 'pre', 'script', 'style']);

export const glue = (text) => tieShort(RULES.reduce((s, [from, to]) => s.replace(from, to), text).replace(OPENING, tieOpening));

const plain = (node) => node?.value ?? (node?.children ?? []).map(plain).join('');

// A sentence that opens with a one-word link has its first space in the text
// after the link, where glue() sees no sentence.
const tieAfterLink = (value, before, link) => {
  const word = link?.type === 'element' ? plain(link) : '';
  const next = value.match(/^[ \n]+([^\s<]+)/)?.[1];
  if (!next || !/^[A-ZÆØÅ]\S*$/.test(word) || !/[.!?]["'”»)]*[ \n]+$/.test(plain(before))) return value;
  return word.length + next.length + 1 > MAX_OPENING ? value : `\u00a0${value.trimStart()}`;
};

export function rehypeNbsp() {
  return (tree) => {
    const walk = (node, before, link) => {
      if (node.type === 'text') node.value = tieAfterLink(glue(node.value), before, link);
      if (node.type === 'raw') node.value = node.value.split(/(<[^>]*>)/).map((s, i) => (i % 2 ? s : glue(s))).join('');
      if (node.type === 'element' && RAW.has(node.tagName)) return;
      (node.children ?? []).forEach((child, i, all) => walk(child, all[i - 2], all[i - 1]));
    };
    walk(tree);
  };
}
