import React, { useState } from 'react'

const AddBike = () => {

  const [image, setImage] = useState(null)
  const [car, setCar] = useState({
    brand: '',
    model: '',
    year: 0,
    pricePerDay: 0,
    category: '',
    transmission: '',
    fuel_type: '',
    seating_capacity: 0,
    location: '',
    description: '',
  })
  return (
    <div>
      
    </div>
  )
}

export default AddBike
