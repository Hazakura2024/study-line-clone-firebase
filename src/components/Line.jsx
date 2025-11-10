import React, { useEffect, useState } from 'react'
import SignOut from './SignOut'
import { db } from '../firebase'
import { collection, getDocs, limit, onSnapshot, orderBy, query } from 'firebase/firestore';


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
            <div>Line</div>
            {console.log(messages)}




            <SignOut />
        </>
    )
}

export default Line