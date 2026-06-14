"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Generate = () => {
  const router = useRouter()
  const [links, setLinks] = useState([{link: "", linktext: ""}])
  const [handle, sethandle] = useState("")
  const [pic, setpic] = useState("")
  const [desc, setdesc] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (index, link, linktext) => { 
    setLinks((initialLinks)=>{
      return initialLinks.map((item, i)=>{
        if (i==index){
          return {link, linktext}
        }
        else {
          return item
        }
      })
    })
   }

   const addLink = () => { 
    setLinks(links.concat([{link: "", linktext: ""}]))
    }

  const submitLinks = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "links": links, 
      "handle": handle,
      "pic": pic,
      "desc": desc
    });

    console.log(raw)

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    setLoading(true)
   const r = await fetch("http://localhost:3000/api/generate", requestOptions)
   console.log(r)
   const result = await r.json()
   if(result.success){ 
     toast.success(result.message)
     setTimeout(() => {
       router.push(`/${handle}`)
     }, 1500)
    }
    else{
      toast.error(result.message)
      setLoading(false)
    }
  }

  const removeLink = (index) => {
    setLinks(links.filter((_, i) => i !== index))
  }

  return (
    <div className='bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100 min-h-screen'>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column - Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 border border-purple-100">
            <div className="mb-8">
              <h1 className='font-bold text-4xl lg:text-5xl text-gray-900 mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text'>
                Create your BitTree
              </h1>
              <p className="text-gray-600">Build your personalized link-in-bio page in minutes</p>
            </div>

            <div className='flex flex-col gap-8'>
              {/* Step 1 */}
              <div className="item">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">1</div>
                  <h2 className='font-semibold text-xl text-gray-800'>Claim your Handle</h2>
                </div>
                <div className='ml-11'>
                  <input 
                    value={handle || ""} 
                    onChange={e=>{sethandle(e.target.value)}} 
                    className='w-full px-6 py-3 border-2 border-gray-200 focus:border-purple-400 focus:outline-none rounded-2xl transition-all duration-200 hover:border-gray-300'
                    type="text" 
                    placeholder='yourname' 
                  />
                  {handle && <p className="text-sm text-gray-500 mt-2">bittree.com/<span className="font-semibold text-purple-600">{handle}</span></p>}
                </div>
              </div>

              {/* Step 2 */}
              <div className="item">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">2</div>
                  <h2 className='font-semibold text-xl text-gray-800'>Add Links</h2>
                </div>
                <div className="ml-11 space-y-4">
                  {links && links.map((item, index)=>{
                    return (
                      <div key={index} className='bg-gray-50 p-4 rounded-2xl border border-gray-200 hover:border-purple-200 transition-all duration-200'>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold text-gray-500">Link {index + 1}</span>
                          {links.length > 1 && (
                            <button 
                              onClick={() => removeLink(index)}
                              className="text-red-400 hover:text-red-600 text-sm font-medium transition-colors"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        <input 
                          value={item.linktext || ""} 
                          onChange={e=>{handleChange(index, item.link, e.target.value)}} 
                          className='w-full px-4 py-2.5 mb-2 border border-gray-300 focus:border-purple-400 focus:outline-none rounded-xl transition-all duration-200' 
                          type="text" 
                          placeholder='Link title (e.g., My Portfolio)' 
                        />
                        <input 
                          value={item.link || ""} 
                          onChange={e=>{handleChange(index, e.target.value, item.linktext)}} 
                          className='w-full px-4 py-2.5 border border-gray-300 focus:border-purple-400 focus:outline-none rounded-xl transition-all duration-200'
                          type="text" 
                          placeholder='https://example.com' 
                        />
                      </div>
                    )
                  })}
                  <button 
                    onClick={()=> addLink()} 
                    className='w-full py-3 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 font-semibold rounded-xl hover:from-purple-200 hover:to-pink-200 transition-all duration-200 border-2 border-dashed border-purple-300 hover:border-purple-400'
                  >
                    + Add Another Link
                  </button>
                </div>
              </div>

              {/* Step 3 */}
              <div className="item">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">3</div>
                  <h2 className='font-semibold text-xl text-gray-800'>Profile Details</h2>
                </div>
                <div className='ml-11 space-y-4'>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Profile Picture URL</label>
                    <input 
                      value={pic || ""} 
                      onChange={e=>{setpic(e.target.value)}} 
                      className='w-full px-6 py-3 border-2 border-gray-200 focus:border-purple-400 focus:outline-none rounded-2xl transition-all duration-200 hover:border-gray-300' 
                      type="text" 
                      placeholder='https://example.com/image.jpg' 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                    <textarea 
                      value={desc || ""} 
                      onChange={e=>{setdesc(e.target.value)}} 
                      className='w-full px-6 py-3 border-2 border-gray-200 focus:border-purple-400 focus:outline-none rounded-2xl transition-all duration-200 hover:border-gray-300 resize-none' 
                      rows="3"
                      placeholder='Tell people about yourself...'
                    />
                  </div>
                  <button 
                    disabled={pic == "" || handle=="" || links[0].linktext == "" || loading} 
                    onClick={()=>{submitLinks()}} 
                    className='w-full disabled:bg-gray-300 disabled:cursor-not-allowed py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-2xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl'
                  >
                    {loading ? 'Creating your BitTree...' : 'Create your BitTree 🚀'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Preview */}
          <div className="lg:sticky lg:top-12">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-purple-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Preview</h3>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 min-h-[400px] flex flex-col items-center">
                {/* Profile Picture */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 mb-4 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                  {pic ? (
                    <img src={pic} alt="Profile" className="w-full h-full object-cover" onError={(e) => {e.target.style.display = 'none'}} />
                  ) : (
                    <span className="text-white text-3xl font-bold">{handle ? handle[0].toUpperCase() : '?'}</span>
                  )}
                </div>
                
                {/* Handle */}
                <h4 className="text-xl font-bold text-gray-900 mb-2">@{handle || 'yourhandle'}</h4>
                
                {/* Description */}
                <p className="text-gray-600 text-center text-sm mb-6 px-4">{desc || 'Your bio will appear here'}</p>
                
                {/* Links */}
                <div className="w-full space-y-3">
                  {links.map((item, index) => (
                    <div key={index} className="bg-white rounded-xl p-4 text-center font-medium text-gray-700 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200">
                      {item.linktext || `Link ${index + 1}`}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      <ToastContainer position="bottom-right" theme="colored" />
    </div>
  )
}

export default Generate