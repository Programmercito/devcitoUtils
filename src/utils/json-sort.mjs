/**
 * Format JSON with object keys sorted at every level.
 * @param {string} text
 * @param {'asc' | 'desc'} direction
 * @returns {string}
 */
export function sortJSONKeys(text, direction) {
  const value = JSON.parse(text);
  const compare = (a, b) => {
    const order = a.localeCompare(b, 'es') || (a < b ? -1 : a > b ? 1 : 0);
    return direction === 'asc' ? order : -order;
  };

  function format(value, depth) {
    if (value === null || typeof value !== 'object') return JSON.stringify(value);

    const indent = '    '.repeat(depth);
    const childIndent = '    '.repeat(depth + 1);
    if (Array.isArray(value)) {
      if (value.length === 0) return '[]';
      return `[\n${value.map(item => `${childIndent}${format(item, depth + 1)}`).join(',\n')}\n${indent}]`;
    }

    const keys = Object.keys(value).sort(compare);
    if (keys.length === 0) return '{}';
    return `{\n${keys.map(key => `${childIndent}${JSON.stringify(key)}: ${format(value[key], depth + 1)}`).join(',\n')}\n${indent}}`;
  }

  return format(value, 0);
}
