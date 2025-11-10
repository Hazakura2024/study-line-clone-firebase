import { Button } from '@mui/material'
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth, provider } from '../firebase';


function SignIn() {
    function signInWithGoogle() {
        
        signInWithPopup(auth, provider);
    }
    
  return (
    <div>
        <Button onClick={signInWithGoogle}>グーグルでログインする</Button>
    </div>
  )
}

export default SignIn