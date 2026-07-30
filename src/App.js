import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Body from './components/Body';
import { Provider } from 'react-redux';
import { appStoe } from './util/appStore';

function App() {
  return (
    <div>
      <Provider store = {appStoe}>
        <Body></Body>
      </Provider>
      
    </div>
  );
}

export default App;
