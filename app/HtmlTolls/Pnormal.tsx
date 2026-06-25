

interface Props{
  children:string;

}

export default function Pnormal({children}:Props) {
  return (
    <p className="text-[#c5b5a1]  text-xs ">{children}</p>
  )
}
