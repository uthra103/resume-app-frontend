
import './App.css'
import { Route, Routes } from 'react-router-dom';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Landingpage from './Pages/Landingpage'
import Resumegenerator from './Pages/Resumegenerator'
import History from './Pages/History'
import Form from './Pages/Form'
import Pagenotfount from './Pages/Pagenotfount'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='' element={<Landingpage />} />
        <Route path='/resume-generator' element={<Resumegenerator />} />
        <Route path='/history' element={<History />} />
        <Route path='/form' element={<Form />} />
        <Route path='/*' element={<Pagenotfount />} />
      </Routes>

      <Footer />

    </>
  )
}

export default App
