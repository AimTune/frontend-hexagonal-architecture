import { useState } from 'react'
import CreatePostForm from './components/CreatePostForm'
import ListPosts from './components/PostList'

function App() {
  return (
    <>
     <CreatePostForm />
     <ListPosts />
    </>
  )
}

export default App
