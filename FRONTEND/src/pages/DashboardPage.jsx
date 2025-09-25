import React from 'react'
import UrlForm from '../components/UrlForm.jsx'
import UserUrl from '../components/UserUrl.jsx'
const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-md p-8 w-full max-w-4xl">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          URL Shortener
        </h1>
        <UrlForm/>
        <UserUrl/>
      </div>
    </div>

  )
}

export default DashboardPage
