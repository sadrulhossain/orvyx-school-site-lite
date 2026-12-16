/** Dates and numbers in the page's language (Bangla digits for bn). Data dates are ISO days, so they are read as UTC. */
const tag = (locale: string) => (locale === 'bn' ? 'bn-BD' : 'en-GB')

export const formatDate = (locale: string, iso: string): string => new Intl.DateTimeFormat(tag(locale), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))

/** No digit grouping: the figures include years. */
export const formatNumber = (locale: string, value: number): string => new Intl.NumberFormat(tag(locale), { useGrouping: false }).format(value)
