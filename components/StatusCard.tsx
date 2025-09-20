import React from 'react'
import type { StatusCard } from '../types/globalTypes'

const StatusCard = ({amount, description}:StatusCard) => {
  return (
    <div className='rounded-2xl h-[100px] w-[240px] flex flex-col justify-center items-center bg-teal-500'>
      <p className='font-bold text-2xl'>{amount}</p>
      <p className='text-xs'>{description}</p>
    </div>
  )
}

export default StatusCard
