import { useState } from "react";
import useAppStore from "../store/appStore";
import type { PropertyType } from "../types/types";

const amenityOptions = [
	{ id: "wifi", label: "Wi-Fi" },
	{ id: "air-conditioning", label: "Кондиционер" },
	{ id: "washing-machine", label: "Стиральная машина" },
	{ id: "pool", label: "Бассейн" },
	{ id: "parking", label: "Парковка" },
	{ id: "kitchen", label: "Кухня" },
	{ id: "tv", label: "Телевизор" },
];

const propertyTypes: PropertyType[] = ["house", "apartment", "hotel"];

const typeLabels = {
	house: "Дом",
	apartment: "Квартира",
	hotel: "Отель",
};

const FilterModal = ({ onClose }: { onClose: () => void }) => {
	const { filters, updateFilters } = useAppStore();
	const [localFilters, setLocalFilters] = useState(filters);

	const handleAmenityChange = (amenity: string) => {
		setLocalFilters((prev) => ({
			...prev,
			amenities: prev.amenities.includes(amenity)
				? prev.amenities.filter((a) => a !== amenity)
				: [...prev.amenities, amenity],
		}));
	};

	const handleNumberInputChange = (
		field: keyof typeof localFilters,
		value: string
	) => {
		let numValue: number | null = value === "" ? null : parseInt(value);

		// Для цены обрабатываем отдельно
		if (field === "priceMax" && value === "") {
			numValue = null;
		} else {
			numValue = value === "" ? 0 : parseInt(value);
		}

		setLocalFilters((prev) => ({
			...prev,
			[field]: isNaN(numValue as number)
				? field === "priceMax"
					? null
					: 0
				: numValue,
		}));
	};

	const handleApply = () => {
		updateFilters(localFilters);
		onClose();
	};

	const handleReset = () => {
		setLocalFilters({
			city: "",
			type: "",
			priceMin: 0,
			priceMax: null,
			guests: 1,
			rooms: 0,
			bathrooms: 0,
			beds: 0,
			amenities: [],
		});
	};

	return (
		<div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
			<div className="bg-white rounded-lg p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
				<div className="flex justify-between items-center mb-4">
					<h2 className="text-xl font-semibold">Фильтры</h2>
					<button
						onClick={onClose}
						className="text-gray-500 hover:text-gray-700 cursor-pointer">
						✕
					</button>
				</div>

				<div className="space-y-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Тип недвижимости
						</label>
						<div className="flex space-x-4">
							{propertyTypes.map((type) => (
								<label
									key={type}
									className="flex items-center cursor-pointer">
									<input
										type="radio"
										checked={localFilters.type === type}
										onChange={() =>
											setLocalFilters({
												...localFilters,
												type,
											})
										}
										className="mr-2 cursor-pointer"
									/>
									{typeLabels[type]}
								</label>
							))}
							<label className="flex items-center cursor-pointer">
								<input
									type="radio"
									checked={localFilters.type === ""}
									onChange={() =>
										setLocalFilters({
											...localFilters,
											type: "",
										})
									}
									className="mr-2 cursor-pointer"
								/>
								Любой
							</label>
						</div>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Диапазон цены
						</label>
						<div className="flex items-center space-x-4">
							<input
								type="number"
								value={localFilters.priceMin || ""}
								onChange={(e) =>
									handleNumberInputChange(
										"priceMin",
										e.target.value
									)
								}
								className="rounded p-2 w-1/2 custom-shadow-inset"
								placeholder="От"
								min="0"
							/>
							<input
								type="number"
								value={
									localFilters.priceMax === null
										? ""
										: localFilters.priceMax
								}
								onChange={(e) =>
									handleNumberInputChange(
										"priceMax",
										e.target.value
									)
								}
								className="rounded p-2 w-1/2 custom-shadow-inset"
								placeholder="Не ограничено"
								min="0"
							/>
						</div>
					</div>

					<div className="grid grid-cols-3 gap-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Комнаты
							</label>
							<input
								type="number"
								min="0"
								value={localFilters.rooms || ""}
								onChange={(e) =>
									handleNumberInputChange(
										"rooms",
										e.target.value
									)
								}
								className="rounded p-2 w-full custom-shadow-inset"
								placeholder="Любое"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Санузлы
							</label>
							<input
								type="number"
								min="0"
								value={localFilters.bathrooms || ""}
								onChange={(e) =>
									handleNumberInputChange(
										"bathrooms",
										e.target.value
									)
								}
								className="rounded p-2 w-full custom-shadow-inset"
								placeholder="Любое"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Кровати
							</label>
							<input
								type="number"
								min="0"
								value={localFilters.beds || ""}
								onChange={(e) =>
									handleNumberInputChange(
										"beds",
										e.target.value
									)
								}
								className="rounded p-2 w-full custom-shadow-inset"
								placeholder="Любое"
							/>
						</div>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Удобства
						</label>
						<div className="grid grid-cols-2 gap-2">
							{amenityOptions.map((amenity) => (
								<label
									key={amenity.id}
									className="flex items-center cursor-pointer">
									<input
										type="checkbox"
										checked={localFilters.amenities.includes(
											amenity.id
										)}
										onChange={() =>
											handleAmenityChange(amenity.id)
										}
										className="mr-2 cursor-pointer"
									/>
									{amenity.label}
								</label>
							))}
						</div>
					</div>
				</div>

				<div className="flex justify-between mt-6">
					<button
						onClick={handleReset}
						className="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 cursor-pointer custom-shadow custom-shadow-hover">
						Сбросить
					</button>
					<button
						onClick={handleApply}
						className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer custom-shadow custom-shadow-hover">
						Применить
					</button>
				</div>
			</div>
		</div>
	);
};

export default FilterModal;
