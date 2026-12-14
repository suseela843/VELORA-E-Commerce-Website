import './App.css'
import Navbar from './components/Navbar'
import { CartProvider } from './context/Cartcontext'
function App() {
    return (
        <>
            <CartProvider>
                <Navbar></Navbar>
            </CartProvider>

        </>
    )
}
export default App