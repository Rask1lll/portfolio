import { LangProvider } from "./i18n";
import PortfolioPage from "./pages/PortfolioPage";

export default function App() {
  return (
    <LangProvider>
      <PortfolioPage />
    </LangProvider>
  );
}
