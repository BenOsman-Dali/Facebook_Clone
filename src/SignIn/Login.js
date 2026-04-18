import React from 'react'
import './Login.css'
import { Button } from 'react-bootstrap';
import {auth, provider} from '../firebase'
import { useStateValue } from '../StateProvider';
import { actionTypes } from '../reducer';
function Login() {
    const [state, dispatch] = useStateValue(); //hook
    const signIn = () => {
        // Sign in 
        auth
        .signInWithPopup(provider)  
        .then((data) => {
            console.log(data.user);
            dispatch({
                type: actionTypes.SET_USER,
                user: data.user,
            });
        })
        .catch((error) => {alert(error.message)});
    }
    return (
        <div className='login'>
            <div className='login__logo'>
                <img src='https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Facebook_Logo_2023.png/1280px-Facebook_Logo_2023.png?_=20231011121526' alt=''/>
                <img src='https://www.logo.wine/a/logo/Facebook/Facebook-Logo.wine.svg' alt='' />
            </div>
            <Button type="submit" onClick={signIn}>
                Sign In
            </Button>
        </div>
    )
}

export default Login