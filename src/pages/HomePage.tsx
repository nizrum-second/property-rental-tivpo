import { useMemo, useState } from "react";
import PropertyCard from "../components/PropertyCard";
import useAppStore from "../store/appStore";
import FilterModal from "../components/FilterModal";

const HomePage = () => {
	const { properties, filters, updateFilters } = useAppStore();
	const [isModalOpen, setIsModalOpen] = useState(false);

	// Считаем количество активных фильтров
	const activeFiltersCount = useMemo(() => {
		let count = 0;

		if (filters.city) count++;
		if (filters.type) count++;
		if (filters.priceMin > 0 || filters.priceMax) count++;
		if (filters.guests > 1) count++;
		if (filters.rooms > 0) count++;
		if (filters.bathrooms > 0) count++;
		if (filters.beds > 0) count++;
		count += filters.amenities.length;

		return count;
	}, [filters]);

	const filteredProperties = properties.filter((property) => {
		if (
			filters.city &&
			!property.city.toLowerCase().includes(filters.city.toLowerCase())
		) {
			return false;
		}
		if (filters.type && property.type !== filters.type) {
			return false;
		}
		if (property.price < filters.priceMin) {
			return false;
		}
		if (filters.priceMax && property.price > filters.priceMax) {
			return false;
		}
		if (filters.guests && property.guests < filters.guests) {
			return false;
		}
		if (filters.rooms && property.rooms < filters.rooms) {
			return false;
		}
		if (filters.bathrooms && property.bathrooms < filters.bathrooms) {
			return false;
		}
		if (filters.beds && property.beds < filters.beds) {
			return false;
		}
		if (
			filters.amenities.length > 0 &&
			!filters.amenities.every((amenity) =>
				property.amenities.includes(amenity)
			)
		) {
			return false;
		}
		return true;
	});

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="mb-8">
				<h1 className="text-2xl font-bold mb-4">
					Найдите идеальное жилье для отдыха или жизни
				</h1>

				<div className="flex gap-2 flex-wrap">
					{/* Поле города с подписью */}
					<div className="flex-1">
						<label
							htmlFor="city-input"
							className="block text-sm font-medium text-gray-700 mb-1">
							Город
						</label>
						<input
							id="city-input"
							type="text"
							placeholder="Например, Москва"
							value={filters.city}
							onChange={(e) =>
								updateFilters({ city: e.target.value })
							}
							className="custom-shadow-inset rounded-lg px-4 py-2 w-full"
						/>
					</div>

					{/* Поле количества гостей с подписью */}
					<div>
						<label
							htmlFor="guests-input"
							className="block text-sm font-medium text-gray-700 mb-1">
							Кол-во чел.
						</label>
						<input
							id="guests-input"
							type="number"
							placeholder="1"
							min="1"
							value={filters.guests || ""}
							onChange={(e) =>
								updateFilters({
									guests: Number(e.target.value),
								})
							}
							className="custom-shadow-inset rounded-lg px-4 py-2 w-24"
						/>
					</div>

					{/* Кнопка фильтров */}
					<div className="self-end">
						<button
							onClick={() => setIsModalOpen(true)}
							className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 
                            relative h-[42px] cursor-pointer custom-shadow custom-shadow-hover">
							Фильтры
							{activeFiltersCount > 0 && (
								<span
									className="absolute -top-2 -right-2 bg-red-500 text-white text-xs 
                                font-bold rounded-full h-5 w-5 flex items-center justify-center">
									{activeFiltersCount}
								</span>
							)}
						</button>
					</div>
				</div>
			</div>

			{filteredProperties.length === 0 ? (
				<div className="text-center py-12">
					<p className="text-lg text-gray-600">
						Ничего не найдено. 
                        Попробуйте изменить параметры поиска.
					</p>
				</div>
			) : (
				<div className="grid grid-cols-1 
                sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredProperties.map((property) => (
						<PropertyCard
							key={property.id}
							property={property}
						/>
					))}
				</div>
			)}

			{isModalOpen && (
				<FilterModal onClose={
                    () => setIsModalOpen(false)
                } />
			)}
		</div>
	);
};

export default HomePage;
