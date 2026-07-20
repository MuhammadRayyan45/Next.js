import React from "react";

const Blog = async ({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) => {
  const { slug } = await params;

  return (
    <div>
      <h1>{slug.join(" / ")}</h1>
    </div>
  );
};

export default Blog;