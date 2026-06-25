

interface Props{
  children:string;

}

export default function H3({children}:Props) {
  return (
    <h3 className="text-[#b8a489] mt-2  font-medium">{children}</h3>
  )
}
