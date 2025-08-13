import './App.css';
import CastList from './components/CastList/CastList';
import CurrentCastMember from './components/CurrentCastMember/CurrentCastMember';
import { CastProvider } from './context/AppContext';
import { Provider } from './chakra/ui/provider'


function App() {
  
  return (
    <Provider>
      <CastProvider>
        <CastList/>
        <CurrentCastMember/>
      </CastProvider>
    </Provider>
  );
}

export default App;
