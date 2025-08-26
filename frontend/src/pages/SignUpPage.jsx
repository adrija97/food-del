import { SignUp } from '@clerk/clerk-react'
import React from 'react'

const SignUpPage = () => {
  return (
    <div className='flex w-full justify-center h-screen'>
        <SignUp signInUrl='/sign-in' />
    </div>
  )
}

export default SignUpPage