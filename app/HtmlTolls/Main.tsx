import { ReactNode } from "react"
interface Props{
  children:ReactNode;
}

export default function Main({children}:Props) {
  return (
    <main className="bg-[#e5bf8d] h-[100em]"> {children} </main>
  )
}
