import PostItem from './PostItem'
export default function PostList({ posts, ...actions }) {
  if (!posts.length) return <p>还没有文章，写下第一篇吧</p>
  return posts.map((post) => (
    <PostItem key={post.id} post={post} {...actions} />
  ))
}
