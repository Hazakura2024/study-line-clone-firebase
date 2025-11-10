import React, { useEffect, useState } from 'react'
import SignOut from './SignOut'
import { auth, db } from '../firebase'
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import SendMessage from './SendMessage';


function Line() {
    const [messages, setMessages] = useState([]);

    // useEffect(() => {
    //     //collectionでドキュメントを取得
    //     const postData = collection(db, "messages")
    //     // console.log(postData)

    //     //getDocsでドキュメントの中のデータを取得
    //     getDocs(postData).then((snapShot) => {
    //         console.log(snapShot.docs.map((doc) => ({...doc.data()})));
    //         // setMessages(snapShot.docs.map((doc) => ({ ...doc.data() })))
    //     });


    // }, [])

    // useEffect(() => {
    //     const q = query(collection(db, "messages"), orderBy("createdAt"), limit(50));
    //     // const unsubscribe = onSnapshot(q, (snapshot) => {
    //     //     setMessages(snapshot.docs.map((doc) => doc.data()));
    //     // });
    //     // return () => unsubscribe();
    //     getDocs(q).then((snapShot) => {
    //         // console.log(snapShot.docs.map((doc) => ({...doc.data()})));
    //         setMessages(snapShot.docs.map((doc) => ({ ...doc.data() })))
    //     });
    // }, [])

    useEffect(() => {
        const q = query(collection(db, "messages"), orderBy("createdAt"), limit(50));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setMessages(snapshot.docs.map((doc) => (doc.data())));
        });
        return () => unsubscribe();
    }, [])


    return (
        <>
            {/* <div>Line</div> */}
            {console.log(messages)}

            <SignOut />

            <div className='msgs'>
                {messages.map(({id,text,photoURL,uid})=>(
                    <div>
                        <div key={id} className={`msg ${uid == auth.currentUser.uid ? "sent" : "received"}`}>
                            <img src={photoURL} alt="" />
                            <p>{text}</p>
                        </div>
                    </div>
                ))}
            </div>
            <SendMessage />
        </>
    )
}

export default Line