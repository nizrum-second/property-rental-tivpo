import PropertyForm from "../components/PropertyForm";
import useAppStore from "../store/appStore";
import { useMemo } from "react";
import type { Property } from "../types/types";
import { Link } from "react-router-dom";

const AddPropertyPage = () => {
	const { addProperty, user } = useAppStore();

	// Используем useMemo для создания начальных данных
	const initialData = useMemo<Omit<Property, "id">>(() => {
		const baseData = {
			title: "",
			city: "",
			type: "apartment" as const,
			price: 0,
			guests: 1,
			rooms: 1,
			bathrooms: 1,
			beds: 1,
			amenities: [],
			description: "",
			images: [],
			owner: {
				name: user?.name || "",
				phone: user?.phone || "",
				email: user?.email || "",
			},
		};

		return baseData;
	}, [user]); // Зависимость от user

	if (!user) {
		return (
			<div className="container mx-auto px-4 py-8 text-center">
				<h1 className="text-2xl font-bold mb-4">
					Необходимо авторизоваться
				</h1>
				<p className="mb-4">
					Чтобы добавить объявление, пожалуйста, войдите в систему
				</p>
				<Link
					to="/login"
					className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
					Войти
				</Link>
			</div>
		);
	}

	return (
		<div className="container mx-auto px-4 py-8">
			<h1 className="text-2xl font-bold mb-6">
				Добавить новое объявление
			</h1>
			<PropertyForm
				initialData={initialData}
				onSubmit={addProperty}
				onCancel={() => window.history.back()}
				isEditMode={false}
			/>
		</div>
	);
};

export default AddPropertyPage;
