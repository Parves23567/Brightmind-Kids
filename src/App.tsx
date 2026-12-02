import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { CurriculumProvider } from './context/CurriculumContext';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <LanguageProvider>
      <CurriculumProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </CurriculumProvider>
    </LanguageProvider>
  );
}

export default App;
