import { ApiFetch } from '@/service/ApiFetch';
import React from 'react';
// first way
// const fetchApi=async()=>{
//     const res=await fetch('https://jsonplaceholder.typicode.com/posts')
//     return res.json()
// }

// third way
// const fetchApi=async()=>{
//     try{
//         const res=await fetch('https://jsonplaceholder.typicode.com/posts')
//     return res.json()
//     }
//     catch(err){
//         console.error(err)
//     }
// }

// fourth way
const fetchApi=async()=>{
    const res=await fetch('https://jsonplaceholder.typicode.com/posts')
    if(!res.ok){
        throw new Error('Failed to fetch api')
    }
    return res.json()
}
const PostPage = async() => {
// second way
    // const posts=await ApiFetch()
    const posts=await fetchApi()
    return (
        <div>
            post are coming : {posts.length}
        </div>
    );
};

export default PostPage;