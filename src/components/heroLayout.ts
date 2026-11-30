export const LETTERS = 6 // each name is six letters
export const CENTRED = '(max-width: 1024px)' // tablets and phones: names stacked and centred

export type Layout = {
  size: number // square size in px
  offset: number // left edge of the name block in px
  columns: number // squares across the whole window
  span: number // squares across the name block
}

// Desktop: TUCKER left on the top row, LAVELL on the bottom row starting under the K,
// so the block is 9 squares wide. Tablets and phones: both names stacked and centred, 6 wide.
// The square size divides the window width exactly, so every square is whole and equal,
// and the block is centred and no wider than the content area.
export function computeLayout(
  width: number,
  centred: boolean,
  content = 1200,
  gutter = 24,
): Layout {
  const span = centred ? LETTERS : LETTERS + 3
  const maxSquare = (Math.min(content, width) - gutter * 2) / span
  let columns = Math.ceil(width / maxSquare)
  if ((columns - span) % 2) columns++ // same number of empty columns on each side
  const size = width / columns
  return { size, offset: ((columns - span) / 2) * size, columns, span }
}
