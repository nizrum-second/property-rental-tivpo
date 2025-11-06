import { useState } from "react";
import PropertyCard from "../components/PropertyCard";
import useAppStore from "../store/appStore";
import EditPropertyModal from "../components/EditPropertyModal";
import type { Property } from "../types/types";
import { Link } from "react-router-dom";

const UserAdsPage = () => {
	const { user, properties } = useAppStore();
	const [editingProperty, setEditingProperty] = useState<Property | null>(
		null
	);

	if (!user) {
		return <div className="text-center py-8">Пользователь не найден</div>;
	}

	const userProperties = properties.filter(
		(property) => property.owner.email === user.email
	);

	const handleEditClick = (property: Property) => {
		setEditingProperty(property);
	};

	const handleCloseModal = () => {
		setEditingProperty(null);
	};

	return (
		<div className="bg-white rounded-lg shadow-md p-6 custom-shadow">
			<div className="flex justify-between items-center mb-6 flex-wrap gap-4">
				<h1 className="text-2xl font-bold">Мои объявления</h1>
				<span className="text-gray-500">
					{userProperties.length} объявлени
					{userProperties.length % 10 === 1 &&
					userProperties.length !== 11
						? "е"
						: userProperties.length % 10 <= 4 &&
						  userProperties.length % 10 >= 2 &&
						  userProperties.length > 14 &&
						  userProperties.length < 12
						? "я"
						: "й"}
				</span>
			</div>

			{userProperties.length === 0 ? (
				<div className="text-center py-12">
					<p className="text-lg text-gray-600">
						У вас пока нет объявлений. Хотите создать первое?
					</p>
					<Link
						to="/add-property"
						className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
						Добавить объявление
					</Link>
				</div>
			) : (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{userProperties.map((property) => (
						<div
							className="relative group rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 custom-shadow custom-shadow-hover"
							key={property.id}>
							<PropertyCard property={property} />
							<button
								onClick={() => handleEditClick(property)}
								className="absolute top-2 right-2 bg-blue-600 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer">
								Редактировать
							</button>
						</div>
					))}
				</div>
			)}

			{editingProperty && (
				<EditPropertyModal
					property={editingProperty}
					onClose={handleCloseModal}
				/>
			)}
		</div>
	);
};

export default UserAdsPage;
