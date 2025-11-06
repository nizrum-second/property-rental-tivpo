import { useCallback, useState } from "react";
import type { Property, PropertyType } from "../types/types";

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

interface PropertyFormProps {
	initialData: Omit<Property, "id">;
	onSubmit: (property: Omit<Property, "id">) => void;
	onCancel: () => void;
	isEditMode?: boolean;
}

const PropertyForm = ({
	initialData,
	onSubmit,
	onCancel,
	isEditMode = false,
}: PropertyFormProps) => {
	const [formData, setFormData] =
		useState<Omit<Property, "id">>(initialData);
	const [dragActive, setDragActive] = useState(false);

	const handleAmenityChange = (amenity: string) => {
		setFormData((prev) => ({
			...prev,
			amenities: prev.amenities.includes(amenity)
				? prev.amenities.filter((a) => a !== amenity)
				: [...prev.amenities, amenity],
		}));
	};

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files) {
			const files = Array.from(e.target.files);
			processFiles(files);
		}
	};

	const handleDrag = useCallback((e: React.DragEvent) => {
		e.preventDefault();
		e.stopPropagation();
		if (e.type === "dragenter" || e.type === "dragover") {
			setDragActive(true);
		} else if (e.type === "dragleave") {
			setDragActive(false);
		}
	}, []);

	const handleDrop = useCallback((e: React.DragEvent) => {
		e.preventDefault();
		e.stopPropagation();
		setDragActive(false);
		if (e.dataTransfer.files) {
			const files = Array.from(e.dataTransfer.files);
			processFiles(files);
		}
	}, []);

	const processFiles = (files: File[]) => {
		const imageFiles = files.filter((file) =>
			file.type.startsWith("image/")
		);

		if (imageFiles.length === 0) {
			alert("Пожалуйста, загружайте только изображения");
			return;
		}

		const newImages = imageFiles.map((file) => ({
			file,
			preview: URL.createObjectURL(file),
		}));

		setFormData((prev) => ({
			...prev,
			images: [...prev.images, ...newImages],
		}));
	};

	const removeImage = (index: number) => {
		setFormData((prev) => {
			const newImages = [...prev.images];
			const removed = newImages.splice(index, 1)[0];

			if (typeof removed !== "string") {
				URL.revokeObjectURL(removed.preview);
			}

			return { ...prev, images: newImages };
		});
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit({
			...formData,
			images: formData.images.map((img) =>
				typeof img === "string" ? img : img.preview
			),
		});
		if (!isEditMode) {
            window.history.back();
        }
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="space-y-6">
			{/* Все поля формы из AddPropertyForm.tsx */}
			<div>
				<h2 className="text-xl font-semibold mb-4">
					Основная информация
				</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Название
						</label>
						<input
							type="text"
							value={formData.title}
							onChange={(e) =>
								setFormData({
									...formData,
									title: e.target.value,
								})
							}
							className="rounded-lg px-4 py-2 w-full custom-shadow-inset"
							required
							placeholder="Например, Квартира в центре города"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Город
						</label>
						<input
							type="text"
							value={formData.city}
							onChange={(e) =>
								setFormData({
									...formData,
									city: e.target.value,
								})
							}
							className="rounded-lg px-4 py-2 w-full custom-shadow-inset"
							required
							placeholder="Например, Москва"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Тип недвижимости
						</label>
						<select
							value={formData.type}
							onChange={(e) =>
								setFormData({
									...formData,
									type: e.target.value as PropertyType,
								})
							}
							className="rounded-lg px-4 py-2 w-full custom-shadow-inset">
							{propertyTypes.map((type) => (
								<option
									key={type}
									value={type}>
									{typeLabels[type]}
								</option>
							))}
						</select>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Цена за месяц (₽)
						</label>
						<input
							type="number"
							min="0"
							value={formData.price || ""}
							onChange={(e) =>
								setFormData({
									...formData,
									price: Number(e.target.value),
								})
							}
							className="rounded-lg px-4 py-2 w-full custom-shadow-inset"
							required
							placeholder="Например, 50000"
						/>
					</div>
				</div>
			</div>

			<div>
				<h2 className="text-xl font-semibold mb-4">Характеристики</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Комнаты
						</label>
						<input
							type="number"
							min="1"
							value={formData.rooms}
							onChange={(e) =>
								setFormData({
									...formData,
									rooms: Number(e.target.value),
								})
							}
							className="rounded-lg px-4 py-2 w-full custom-shadow-inset"
							required
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Санузлы
						</label>
						<input
							type="number"
							min="1"
							value={formData.bathrooms}
							onChange={(e) =>
								setFormData({
									...formData,
									bathrooms: Number(e.target.value),
								})
							}
							className="rounded-lg px-4 py-2 w-full custom-shadow-inset"
							required
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Допустимое количество человек
						</label>
						<input
							type="number"
							min="1"
							value={formData.guests}
							onChange={(e) =>
								setFormData({
									...formData,
									guests: Number(e.target.value),
								})
							}
							className="rounded-lg px-4 py-2 w-full custom-shadow-inset"
							required
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Кровати
						</label>
						<input
							type="number"
							min="1"
							value={formData.beds}
							onChange={(e) =>
								setFormData({
									...formData,
									beds: Number(e.target.value),
								})
							}
							className="rounded-lg px-4 py-2 w-full custom-shadow-inset"
							required
						/>
					</div>
				</div>
			</div>

			<div>
				<h2 className="text-xl font-semibold mb-2">Удобства</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
					{amenityOptions.map((amenity) => (
						<label
							key={amenity.id}
							className="flex items-center cursor-pointer">
							<input
								type="checkbox"
								checked={formData.amenities.includes(
									amenity.id
								)}
								onChange={() =>
									handleAmenityChange(amenity.id)
								}
								className="border-none mr-2 cursor-pointer"
							/>
							{amenity.label}
						</label>
					))}
				</div>
			</div>

			<div>
				<h2 className="text-xl font-semibold mb-2">Описание</h2>
				<textarea
					value={formData.description}
					onChange={(e) =>
						setFormData({
							...formData,
							description: e.target.value,
						})
					}
					className="rounded-lg px-4 py-2 w-full h-32 custom-shadow-inset"
					required
				/>
			</div>

			<div className="mt-6">
				<label className="block text-sm font-medium text-gray-700 mb-2">
					Изображения
				</label>

				<div
					className={`rounded-lg p-6 text-center custom-shadow-inset ${
						dragActive
							? "border-blue-500 bg-blue-50"
							: "border-gray-300"
					}`}
					onDragEnter={handleDrag}
					onDragOver={handleDrag}
					onDragLeave={handleDrag}
					onDrop={handleDrop}>
					<div className="flex flex-col items-center justify-center">
						<svg
							className="mx-auto h-12 w-12 text-gray-400"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor">
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
							/>
						</svg>
						<div className="mt-2">
							<label className="cursor-pointer text-blue-600 hover:text-blue-800 font-medium">
								Выберите файлы
								<input
									type="file"
									className="sr-only"
									multiple
									accept="image/*"
									onChange={handleFileChange}
								/>
							</label>
							<p className="text-gray-500 mt-1">
								или перетащите их сюда
							</p>
						</div>
					</div>
				</div>

				{formData.images.length > 0 && (
					<div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
						{formData.images.map((image, index) => (
							<div
								key={index}
								className="relative group">
								<img
									src={
										typeof image === "string"
											? image
											: image.preview
									}
									alt={`Preview ${index}`}
									className="h-32 w-full object-cover rounded-lg"
								/>
								<button
									type="button"
									onClick={() => removeImage(index)}
									className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="h-4 w-4"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor">
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M6 18L18 6M6 6l12 12"
										/>
									</svg>
								</button>
							</div>
						))}
					</div>
				)}
			</div>

			<div>
				<h2 className="text-xl font-semibold mb-4">
					Контактные данные
				</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Имя владельца
						</label>
						<input
							type="text"
							value={formData.owner.name}
							onChange={(e) =>
								setFormData({
									...formData,
									owner: {
										...formData.owner,
										name: e.target.value,
									},
								})
							}
							className="rounded-lg px-4 py-2 w-full custom-shadow-inset"
							required
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Телефон
						</label>
						<input
							type="tel"
							value={formData.owner.phone}
							onChange={(e) =>
								setFormData({
									...formData,
									owner: {
										...formData.owner,
										phone: e.target.value,
									},
								})
							}
							className="rounded-lg px-4 py-2 w-full custom-shadow-inset"
							required
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Email
						</label>
						<input
							type="email"
							value={formData.owner.email}
							onChange={(e) =>
								setFormData({
									...formData,
									owner: {
										...formData.owner,
										email: e.target.value,
									},
								})
							}
							className="rounded-lg px-4 py-2 w-full custom-shadow-inset"
							required
						/>
					</div>
				</div>
			</div>

			<div className="flex justify-end gap-2">
				<button
					type="button"
					onClick={onCancel}
					className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 cursor-pointer custom-shadow custom-shadow-hover">
					Отмена
				</button>
				<button
					type="submit"
					className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 cursor-pointer custom-shadow custom-shadow-hover">
					{isEditMode
						? "Сохранить изменения"
						: "Добавить объявление"}
				</button>
			</div>
		</form>
	);
};

export default PropertyForm;
