import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Pages/Home"
import UpdateModal from "./Components/UpdateModal"

const App = () => {
    return (

        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Home />} />
                <Route path="/edit/:id" element={<UpdateModal />} />
                
            </Routes>
        </BrowserRouter>


    )
}

export default App