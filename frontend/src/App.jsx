import "./App.css";
import { BrowserRouter as Router, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RegisterPage from "./pages/RegisterPage";
import AboutPage from "./pages/About";
import Contact from "./pages/Contact";
import ProductControl from "./Product/ProductControl";
import ProductBrowser from "./Product/ProductBrowser";
function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />

        <Route path="/home" component={Home} />
        <Route path="/register" component={RegisterPage} />
        <Route path="/login" component={LoginPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/contact" component={Contact} />
        <Route path="/products" component={ProductBrowser} />
        <Route path="/control" component={ProductControl} />
      </div>
    </Router>
  );
}

export default App;
