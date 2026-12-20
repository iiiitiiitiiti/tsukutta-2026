// 文を「途中で折り返してよい所」と「離さない所」に分ける。
// 段落の最後の行に「た。」「ア」だけが残らないよう、終わりの4字以上を言葉の切れ目から一続きにする。
// text-wrap: pretty だけでは、日本語の最後の行に1〜2字が残る（Chrome で確かめた）
const words = new Intl.Segmenter('ja', { granularity: 'word' });

// word-break: auto-phrase が途中で切ってしまう言い回し。見つけたら足す
const KEEP = ['分からなくなって', '出題済み'];

// 終わりの一続きがこの字で始まるときは、言葉の途中なので前の言葉ごとつなげる（「な／っている」「画面／になる」）
const MID = /^[っゃゅょーてでにをがはのともへやたれら]/;
// 漢字1字（「見／られる」）や数（「898／種」）のすぐ後ろでも切らない
const JOIN = /^(\p{Script=Han}|[\d,]+)$/u;
// 均等割付けでは、一続きを次の行へ送った分だけ前の行の字の間が広がる。目立たないよう、言葉の途中でつなげるのは4字までにする
const MAX = 4;

export function phrase(text: string): { text: string; keep: boolean }[] {
  const seg = [...words.segment(text)].map((s) => s.segment);
  let tail = '';
  while (seg.length > 0) {
    const prev = seg.at(-1)!;
    const short = tail.length < 4;
    const mid = MID.test(tail) || JOIN.test(prev);
    if (!short && !(mid && (prev + tail).length <= MAX)) break;
    tail = seg.pop() + tail;
  }
  const head = seg.join('');
  const parts = head.split(new RegExp(`(${KEEP.join('|')})`)).map((t) => ({ text: t, keep: KEEP.includes(t) }));
  return [...parts, { text: tail, keep: true }].filter((p) => p.text);
}
