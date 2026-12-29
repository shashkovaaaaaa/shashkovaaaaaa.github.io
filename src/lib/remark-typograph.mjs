// remark-плагин для MDX кейсов: typograph() для текста и строковых пропсов компонентов
// (title="…", items={['…']} и т. п.). Подключён в next.config.ts строкой — так требует Turbopack.
// В заголовках (## …, пропсы и поля *title*) и ячейках таблицы (<Table>) концовка не склеивается.
import { isTitleKey, typograph } from './typograph.mjs';

// Служебные пропсы (пути, пропорции, классы) — не текст, их не трогаем: NBSP в `ratio="2 / 1"`
// ломает CSS aspect-ratio, и картинка схлопывается в нулевую высоту.
const NON_TEXT_PROPS =
  /^(src|href|id|className|style|ratio|mobileRatio|image|mobileImage|direction|variant)$/;

/**
 * Строковые литералы внутри выражения пропса: {['…', '…']}, {[{ title: '…' }]}.
 * @param {any} node
 * @param {'text' | 'heading' | 'cell'} kind
 */
function walkEstree(node, kind) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    node.forEach((n) => walkEstree(n, kind));
    return;
  }
  if (node.type === 'Literal' && typeof node.value === 'string') {
    const next = typograph(node.value, kind);
    if (next !== node.value) {
      node.value = next;
      node.raw = JSON.stringify(next);
    }
    return;
  }
  // { title: '…' } внутри массива объектов — заголовок.
  if (node.type === 'Property') {
    const keyName = node.key?.name ?? node.key?.value;
    if (NON_TEXT_PROPS.test(keyName)) return;
    walkEstree(node.value, isTitleKey(keyName) ? 'heading' : kind);
    return;
  }
  for (const key of Object.keys(node)) {
    if (key !== 'loc' && key !== 'range') walkEstree(node[key], kind);
  }
}

/**
 * @param {any} node
 * @param {'text' | 'heading' | 'cell'} kind
 */
function walk(node, kind) {
  if (node.type === 'text') {
    node.value = typograph(node.value, kind);
    return;
  }
  // Код не трогаем.
  if (node.type === 'code' || node.type === 'inlineCode') return;

  if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
    for (const attr of node.attributes ?? []) {
      if (attr.type !== 'mdxJsxAttribute' || attr.value == null) continue;
      if (NON_TEXT_PROPS.test(attr.name)) continue;
      const attrKind = node.name === 'Table' ? 'cell' : isTitleKey(attr.name) ? 'heading' : 'text';
      if (typeof attr.value === 'string') {
        attr.value = typograph(attr.value, attrKind);
      } else if (attr.value.data?.estree) {
        walkEstree(attr.value.data.estree, attrKind);
      }
    }
  }

  const childKind = node.type === 'heading' ? 'heading' : kind;
  for (const child of node.children ?? []) walk(child, childKind);
}

export default function remarkTypograph() {
  return (tree) => walk(tree, 'text');
}
