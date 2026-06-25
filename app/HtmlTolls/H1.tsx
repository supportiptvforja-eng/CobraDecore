

interface Props{
  children:string;

}

export default function H1({children}:Props) {
  return (
    <h1 className="text-[#c1ab96] font-bold text-xl ">{children}</h1>
  )
}
