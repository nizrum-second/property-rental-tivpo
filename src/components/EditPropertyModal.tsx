import { useState } from "react";
import type { Property } from "../types/types";
import useAppStore from "../store/appStore";
import PropertyForm from "./PropertyForm";

interface EditPropertyModalProps {
	property: Property;
	onClose: () => void;
}

const EditPropertyModal = ({ property, onClose }: EditPropertyModalProps) => {
	const { updateProperty } = useAppStore();
	const [formData, setFormData] = useState<Omit<Property, "id">>({
		title: property.title,
		city: property.city,
		type: property.type,
		price: property.price,
		guests: property.guests,
		rooms: property.rooms,
		bathrooms: property.bathrooms,
		beds: property.beds,
		amenities: [...property.amenities],
		description: property.description,
		images: [...property.images],
		owner: { ...property.owner },
	});

	const handleSubmit = (updatedProperty: Omit<Property, "id">) => {
		updateProperty(property.id, updatedProperty);
		onClose();
	};

	return (
		<div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
			<div className="bg-white rounded-lg p-8 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
				<div className="flex justify-between items-center mb-4">
					<h2 className="text-xl font-semibold">
						Редактирование объявления
					</h2>
					<button
						onClick={onClose}
						className="text-gray-500 hover:text-gray-700">
						✕
					</button>
				</div>

				<PropertyForm
					initialData={formData}
					onSubmit={handleSubmit}
					onCancel={onClose}
					isEditMode={true}
				/>
			</div>
		</div>
	);
};

export default EditPropertyModal;
