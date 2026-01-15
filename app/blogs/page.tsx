import Link from "next/link"
import { blogs } from "../lib/blogStore"

export const revalidate = 60 // ISR: rebuild every 60 seconds

export default async function BlogsPage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Blogs</h1>

      <ul>
        {blogs.map((blog) => (
          <li key={blog.slug} style={{ marginBottom: "1rem" }}>
            <h2>{blog.title}</h2>
            <p>{blog.excerpt}</p>

            <Link href={`/blogs/${blog.slug}`}>
              Read more →
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
