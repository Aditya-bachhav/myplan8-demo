export const numberLabel = (value: number) => String(value).padStart(2, '0')

const tonnes = new Intl.NumberFormat('en-GB', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})
export const formatTonnes = (value: number) => tonnes.format(value)

export function imageSet(file: string, widths: number[]) {
  return widths.map(w => '/images/' + file + '-' + w + '.webp ' + w + 'w').join(', ')
}
