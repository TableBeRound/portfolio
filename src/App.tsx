import { site } from './content/site'

export default function App() {
  return (
    <main>
      <h1>{site.name}</h1>
      <p>{site.title}</p>
    </main>
  )
}
