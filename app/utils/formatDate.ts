const formatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  // Dates have no time, so any other zone could show the day before
  timeZone: 'UTC',
})

export function formatDate(date: string | Date) {
  return formatter.format(new Date(date))
}
