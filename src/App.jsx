import Layout from './components/layout/Layout'
import { ItemListContainer } from './components/ItemListContainer/ItermListContainer'
import { Routes, Route } from 'react-router-dom';
import ProductoDetalle from './components/Productos/ProductoDetalle'
import Cart from './components/Cart/Cart'

function App() {
  return (
    <Routes>{/*envuelve a las demás para mostrar Header y Footer siempre */}
      <Route element={<Layout />}>
        <Route path="/" element={<h1>Página de Inicio</h1>} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
        <Route path="/productos" element={<ItemListContainer Mensaje={"Productos"} />} />
        <Route path="/carrito" element={<Cart />} />
      </Route>
    </Routes>
  );
}

export default App