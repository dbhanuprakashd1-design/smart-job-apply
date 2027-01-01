import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="rounded-xl bg-white p-10 shadow-lg text-center">
        <h1 className="text-3xl font-bold text-blue-600">
          Smart Job Apply
        </h1>

        <p className="mt-3 text-gray-600">
          Your job search automation journey starts here!
        </p>

        <button className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
          Get Started
        </button>
      </div>
    </div>
  )
}

export default App

