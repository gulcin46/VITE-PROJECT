import React from 'react'

const Card = ({product}) => {
    return (
        <div className='min-w-[300px] border border-gray-300 rounded-md shadow-md p-2.5 m-2'>
            <img className='w-full h-[300px] object-contain' src={product.images[0]} alt="" />
            <h1 className='text-2xl font-semibold mt-3' > {product.title}</h1>
            <p className='text-sm my-4'>{product.description}</p>
            <p className='text-red-600 font-medium'>{product.currency}{product.price}</p>
        </div>
    )
}

export default Card