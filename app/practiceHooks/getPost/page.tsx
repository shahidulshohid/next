"use client"

import { useEffect, useState } from "react"
interface Post {
  userid: number;
  id: number;
  title: string;
  body: string;
}

function GetPost() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then(response => response.json())
      .then((data) => {
        setLoading(false)
        setPost(data)
        setError("")
      })
      .catch(() => {
        setLoading(false)
        setPost(null)
        setError("There was a problem")
       })
  }, [])
  console.log(post, "=====================post")

  return (
    <div className="text-center">
      <h1 className="mb-5">GetPost</h1>
      <div>
        {loading ? "Loading..." : post?.title || "No title available"}
      </div>
      {error ? error : null}
    </div>
  )
}

export default GetPost
