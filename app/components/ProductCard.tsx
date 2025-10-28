import Image from "next/image";
import Link from "next/link";

interface ProductProps {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({ id, name, price, image }: ProductProps) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition">
      <Image
        src={image}
        alt={name}
        width={300}
        height={250}
        className="rounded-md object-cover w-full h-48"
      />
      <h2 className="text-lg font-semibold mt-3">{name}</h2>
      <p className="text-gray-600">₹{price}</p>
      <Link
        href={`/products/${id}`}
        className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
      >
        View Details
      </Link>
    </div>
  );
}
