import { useNavigate } from "react-router"
import { useField, toInputProps, useAnecdotes } from "../hooks"

const CreateNew = () => {
  const content = useField("text")
  const author = useField("text")
  const info = useField("text")
  const navigate = useNavigate()
  const { addAnecdote } = useAnecdotes()

  const handleSubmit = async (e) => {
    e.preventDefault()
    await addAnecdote({ content: content.value, author: author.value, info: info.value, votes: 0 })
    navigate("/")
  }

  const handleReset = () => {
    content.reset()
    author.reset()
    info.reset()
  }

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          content
          <input name="content" {...toInputProps(content)} />
        </div>
        <div>
          author
          <input name="author" {...toInputProps(author)} />
        </div>
        <div>
          url for more info
          <input name="info" {...toInputProps(info)} />
        </div>
        <button>create</button>
      </form>
      <button onClick={handleReset}>reset</button>
    </div>
  )
}

export default CreateNew
