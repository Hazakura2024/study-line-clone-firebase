import React, { useState } from 'react'
import { auth, db } from '../firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Input } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

function SendMessage() {

    const [message,setMessage] = useState("");

    const sendMessage = async (e) => {
        e.preventDefault();//formは送信されるとページが再レンダリングされる、その必要はないのでこう書いて防ぐ
    
        //authの中に今ログインしているユーザーの情報が入っている。
        const {uid,photoURL} = auth.currentUser;

        await addDoc(collection(db,"messages"),{
            text: message,
            photoURL,
            uid,
            createdAt: serverTimestamp(),
            //エンター押されたときにサーバー側でタイムスタンプ押してくれる
        })

        setMessage("");
    }

  return (
    <div>
        <form onSubmit={sendMessage}>
            <div className='sendMsg'>
                <Input 
                style={{
                    width: "78%",
                    fontSize: "15px",
                    fontWeight: "550",
                    marginLeft: "5px",
                    marginBottom: "3px"
                }}
                type="text" value={message} placeholder='メッセージを入力してください' onChange={(e) => {setMessage(e.target.value)}}/>
                <SendIcon style={{ color: "#7AC2FF", marginLeft: "20px"}} />
            </div>
        </form>
    </div>
  )
}

export default SendMessage