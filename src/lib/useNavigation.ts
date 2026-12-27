import { navigation, paths } from '../content/pages.ts'
import { useAnnouncements } from './useAnnouncements.ts'

/** The main menu, without the news page while there is nothing to read on it. */
export function useNavigation() {
  const hasNews = useAnnouncements().length > 0
  return navigation.filter(({ to }) => hasNews || to !== paths.news)
}
