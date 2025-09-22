
import { Suspense } from 'react'
import './App.css'
import Countries from './components/countries/Countries'

const fetchlink=async()=>{
  const res=await fetch("https://openapi.programming-hero.com/api/all")
  return res.json()
}
function App() {
  const FetchCountries=fetchlink()

  return (
    <>
   <Suspense fallback={<h1>Loading...</h1>}>
      <Countries FetchCountries={FetchCountries}></Countries> 
   </Suspense>
    </>
  )
}

export default App
