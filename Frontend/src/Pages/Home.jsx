import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from "axios"
import Mainsection from '../Components/Mainsection'
import toast from 'react-hot-toast'

const Home = () => {

  const [todo, setTodo] = useState([])
  const [val, setVal] = useState('')
  const [flag, setFlag] = useState(false)


  async function addTodo() {
    const data = {
      title: val
    }

    setFlag(false)
    const result = await axios.post("http://localhost:8000/new", data)
    console.log(result)
    setFlag(true)
    setVal('')
    toast.success("Todo Added...")
  }

  async function getAll() {
    const result = await axios.get("http://localhost:8000/get")
    setTodo(result.data.data)
    console.log(result.data.data)
  }

  useEffect(() => {
    getAll()
  }, [flag])

  return (

    <>

      <Header />
      <div className='text-center m-4' >
        <input className='bg-gray-200 text-black m-3 p-2 rounded-lg' type='text' value={val} placeholder='Enter Title' onChange={(e) => setVal(e.target.value)} />
        <button className='bg-green-500 p-2 rounded-md px-3 text-white font-semibold' onClick={addTodo}>Add</button>
      </div>
      <Mainsection todo={todo} getAll={getAll} />
      <Footer />

    </>
  )

}

export default Home