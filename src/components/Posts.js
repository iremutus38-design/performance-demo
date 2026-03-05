// src/components/Posts.js
import { getPosts } from "@/lib/data";

export default async function Posts() {
  const posts = await getPosts(); // 3 saniye sürecek

  return (
    <div className="mt-4 p-4 bg-blue-50 rounded shadow">
      <h3 className="font-bold">Yazılar (Alt Bileşen):</h3>
      <ul>
        {posts.map(post => <li key={post.id}>- {post.title}</li>)}
      </ul>
    </div>
  );
}