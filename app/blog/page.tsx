import dynamic from 'next/dynamic'

const BlogClient = dynamic(() => import('./blog-client'), { ssr: false })

export default function BlogPage() {
  return <BlogClient />
}
