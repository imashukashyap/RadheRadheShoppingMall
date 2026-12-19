import { MainLayout } from './components/layout';
import { HomePage } from './pages';

/**
 * Application root.
 * When multi-page navigation is introduced in later phases, wrap routes with
 * a router provider inside this component while reusing MainLayout.
 */
export function App() {
  return (
    <MainLayout>
      <HomePage />
    </MainLayout>
  );
}

export default App;
