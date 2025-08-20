import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./layouts/Footer";
import Header from "./layouts/Header";
import { Container } from "react-bootstrap";
import Products from "./components/Products";
import 'bootstrap/dist/css/bootstrap.min.css';
import Categories from "./components/Categories";
import Brands from "./components/Brands";
import Orders from "./components/Order";
import Stats from "./components/Stats";
import UpdateProduct from "./components/UpdateProduct";
import CreateProduct from "./components/CreateProduct";
import CreateCategory from "./components/CreateCategory";
import UpdateCategory from "./components/UpdateCategory";
import CreateBrand from "./components/CreateBrand";
import UpdateBrand from "./components/UpdateBrand";
import Sale from "./components/Sale";
import CreateSale from "./components/CreateSale";
import UpdateSale from "./components/UpdateSale";
import ProductHighLight from "./components/ProductHighLight";

const App = () => 
{
  return (
    <BrowserRouter>
      <Header />
      
      <Container>
        <Routes>
          <Route path="/products" element={<Products/>} />
          <Route path="/categories" element={<Categories/>} />
          <Route path="/brands" element={<Brands/>} />
          <Route path="/orders" element={<Orders/>} />
          <Route path="/stats" element={<Stats/>} />
          <Route path="/update-product/:prodId" element={<UpdateProduct />} />
          <Route path="/add-product" element={<CreateProduct />} />
          <Route path="/update-category/:catId" element={<UpdateCategory />} />
          <Route path="/add-category" element={<CreateCategory />} />
          <Route path="/add-brand" element={<CreateBrand/>}/>
          <Route path="/update-brand/:brandId" element={<UpdateBrand/>}/>
          <Route path="/sales" element={<Sale/>}/>
          <Route path="/add-sale" element={<CreateSale/>}/>
          <Route path="/update-sale/:saleId" element={<UpdateSale/>}/>
          <Route path="/product-hightlight" element={<ProductHighLight/>}/>
        </Routes>
      </Container>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
