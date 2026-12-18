import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { dummyCarData } from '../assets/assets'

const CarDetails = () => {
    const {id} =useParams()
    const navigate=useNavigate()
    const [car,setCar]=useNavigate(null)

    useEffect(()=>{
        setCar(dummyCarData.find(car=>car._id===id))
    },[id])
  return car ? (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-16'>
        <button>
            <img src={assets.arrow_icon} alt="" />
            Back to all Bikes
        </button>
      
    </div>
  ) : <p>Loading....</p>
}

export default CarDetails
