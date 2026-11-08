export default function Button({ onSubmit, children }) {
  return (
    <div>
      <button onSubmit={onClick}>{children}</button>
    </div>
  )
}
