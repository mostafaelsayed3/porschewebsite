import "./App.css";
import { BrowserRouter as Router, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RegisterPage from "./pages/RegisterPage";

import Contact from "./pages/Contact";
import ProductControl from "./Product/ProductControl";
import ProductBrowser from "./Product/ProductBrowser";
import Login from "./pages/LoginPage";
import OrderPage from "./Product/OrderPage";
function App() {
  return (
    <>
      <Router>
        <div className="app-container">
          <Navbar />

          <Route path="/home" component={Home} />

          <Route path="/register" component={RegisterPage} />
          <Route path="/contact" component={Contact} />
          <Route path="/products" component={ProductBrowser} />
          <Route path="/control" component={ProductControl} />
          <Route path="/order" component={OrderPage} />
          <Route path="/login" component={Login} />
        </div>
      </Router>
    </>
  );
}

export default App;
