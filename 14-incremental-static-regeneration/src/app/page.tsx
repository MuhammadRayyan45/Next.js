export default async function Home() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    {
      next:{
        revalidate: 60,
      },
    }
  );

  const posts = await res.json();

  return (
    <>
      {posts.map((post: any) => (
        <h2 key={post.id}>{post.title}</h2>
      ))}
    </>
  );
}