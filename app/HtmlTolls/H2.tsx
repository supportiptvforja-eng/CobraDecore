

interface Props{
  children:string;

}

export default function H2({children}:Props) {
  return (
    <h2 className="text-[#b8a489] mt-2 font-bold text-base">{children}</h2>
  )
}
