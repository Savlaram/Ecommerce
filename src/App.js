import './App.css';
// import Todo from './Todo';
import { Route, Routes } from 'react-router';
import Header from './Components/Header';
import 'bootstrap/dist/css/bootstrap.min.css';
// import Increment from './Increment';
import Cart from './Cart'; 
import Product from './Product';

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        {/* <Route path='Increment' element={<Increment />} /> */}
        {/* <Route path='Todo' element={<Todo />} /> */}
        <Route path='Cart' element={<Cart />} />
        <Route path='Product' element={<Product />}/>
      </Routes>
      {/* <Cart/> */}
    </div>
  );
}

export default App;