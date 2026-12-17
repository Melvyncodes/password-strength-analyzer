const common = ['password', 'letmein', 'welcome', 'qwerty', 'admin'];
const rows = ['0123456789', 'abcdefghijklmnopqrstuvwxyz', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

function hasRun(text) {
  return rows.some(row => [row, [...row].reverse().join('')].some(direction => {
    for (let i = 0; i <= direction.length - 4; i++) {
      if (text.includes(direction.slice(i, i + 4))) return true;
    }
    return false;
  }));
}

export function analyze(value) {
  const length = [...value].length;
  if (!length) return { length, verdict: 'Choose or type a sample', signals: [] };
  const text = value.normalize('NFKC').toLowerCase();
  const signals = [];
  if (length < 15) signals.push('Shorter than the 15-character teaching benchmark.');
  if (common.some(word => text.includes(word))) signals.push('Contains a familiar word from the small demo list.');
  if (/^(.)\1+$/us.test(text) || /^(.{2,})\1+$/us.test(text)) signals.push('Repeats the same block across the whole sample.');
  if (hasRun(text)) signals.push('Contains a forward or backward run of four letters, keys or digits.');
  return { length, verdict: signals.length ? 'Patterns to review' : 'No listed pattern found', signals };
}
