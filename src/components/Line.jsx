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
        /** 
         * query() は Firestore のクエリ条件（orderBy / where / limit など）を組み合わせて Query オブジェクトを作る関数です。
        実際にデータを取得するわけではなく「どのデータを取るか」の設計図（参照）を返します。
        取得は getDocs() や onSnapshot() に渡して行います。
        query(base: CollectionReference | Query, ...constraints) => Query
        */
       /*
        collection(db, "コレクション名") は Firestore のコレクション参照（CollectionReference）を作る関数です。
        ネットワーク通信は行わず、「どの場所を操作するか」を表す参照を返します。
        返り値 / 用途   CollectionReference を返す。これを addDoc/getDocs/query/onSnapshot などに渡して読み書き・クエリを実行します。
        collection(firestoreOrDocRef, ...pathSegments) →
        */
        const q = query(collection(db, "messages"), orderBy("createdAt"), limit(50));

        /*
        onSnapshot() は指定したドキュメント/クエリの「リアルタイムリスナー」を登録し、データの変更があるたびにコールバックを呼ぶ関数です。
        getDocs() のような一回取得とは違い、継続的に更新を受け取ります。

        onSnapshot(referenceOrQuery, next[, error])
        onSnapshot(referenceOrQuery, { includeMetadataChanges: true }, next[, error])

        next: snapshot を受け取るコールバック (snapshot => {...})

        戻り値は unsubscribe() 関数（呼ぶとリスナー解除）。
        useEffect 内で登録し、クリーンアップで unsubscribe() を必ず呼ぶ（メモリリーク防止）。


        頻繁に更新されるクエリは通信コストがかかるので制限（limit/where）を使う。
        */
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