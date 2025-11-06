import type { Property } from "../types/types";
import { Link } from "react-router-dom";

interface PropertyCardProps {
	property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
	return (
		<Link
			to={`/property/${property.id}`}
			className="rounded-lg overflow-hidden hover:shadow-lg 
            transition-shadow duration-300 custom-shadow custom-shadow-hover">
			<img
				src={
					property.images[0] || "https://via.placeholder.com/600x400"
				}
				alt={property.title}
				className="w-full h-48 object-cover"
			/>
			<div className="p-4">
				<h3 className="text-xl font-semibold mb-2">
					{property.title}
				</h3>
				<p className="text-gray-600 mb-1">{property.city}</p>
				<p className="text-gray-800 font-medium mb-2">
					{property.price.toLocaleString()} ₽ / месяц
				</p>
				<div className="flex justify-between text-sm text-gray-500">
					<span>{property.guests} чел.</span>
					<span>{property.rooms} комн.</span>
					<span>{property.beds} кроват.</span>
				</div>
			</div>
		</Link>
	);
};

export default PropertyCard;
