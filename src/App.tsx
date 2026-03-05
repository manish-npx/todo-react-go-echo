import AppRouter from "@/app/AppRouter"
import ErrorBoundary from "@/app/components/ErrorBoundary"

const App = (): React.ReactElement => {
  return (
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  )
}

export default App