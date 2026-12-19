import { TeoricApp } from '@/components/teoric/app'
import { ThemeProvider } from '@/components/teoric/theme'

export default function Page() {
  return (
    <ThemeProvider>
      <TeoricApp />
    </ThemeProvider>
  )
}
