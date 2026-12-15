import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App'
import { StaticBlog, StateBlog, StorageBlog } from './stages'
import './index.css'
const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
})
const pages = {
  '#static': StaticBlog,
  '#state': StateBlog,
  '#local': StorageBlog,
}
const Page = pages[location.hash] || App
createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <Page />
  </QueryClientProvider>,
)
