

interface Props{
  children:string;

}

export default function P({children}:Props) {
  return (
    <p className="text-[#b8a489] text-base font-medium">{children}</p>
  )
}
