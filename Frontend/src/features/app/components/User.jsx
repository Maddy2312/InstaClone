 import React from 'react'
 
 const User = () => {
   return (
     <div className='flex gap-4 items-center my-4'>
        <div className='h-15 w-15 rounded-full overflow-hidden'>
            <img className='h-full w-full object-cover' src="https://images.unsplash.com/photo-1774112168626-266b10cbb44e?q=80&w=1631&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
        </div>
        <div>
            <h1 className='font-bold'>Arman Rokni</h1>
            <h3>Active 30m ago</h3>
        </div>
     </div>
   )
 }
 
 export default User