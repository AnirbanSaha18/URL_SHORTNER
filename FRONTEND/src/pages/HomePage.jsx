import React from 'react'
import UrlForm from '../components/UrlForm.jsx'

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          URL Shortener
        </h1>
        <UrlForm/>
      </div>
    </div>

  )
}

export default HomePage