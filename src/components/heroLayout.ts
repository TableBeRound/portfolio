export const COLUMNS = 6
export const PHONE = '(max-width: 720px)'

export type Layout = {
  size: number
  offset: number
  columns: number
  rows: number
}

// Pick a square size that divides the window width exactly, so every square is whole and equal,
// with the 6 letter columns centred and no wider than the content area.
export function computeLayout(
  width: number,
  phone: boolean,
  content = 1200,
  gutter = 24,
): Layout {
  const maxSquare = (Math.min(content, width) - gutter * 2) / COLUMNS
  let columns = Math.ceil(width / maxSquare)
  if ((columns - COLUMNS) % 2) columns++ // same number of empty columns on each side
  const size = width / columns
  return {
    size,
    offset: ((columns - COLUMNS) / 2) * size,
    columns,
    rows: phone ? 2 : 3,
  }
}
