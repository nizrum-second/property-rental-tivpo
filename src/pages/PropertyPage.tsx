import { useParams, Link, useNavigate } from "react-router-dom";
import useAppStore from "../store/appStore";

const PropertyPage = () => {
	const { id } = useParams();
	const { properties } = useAppStore();
	const property = properties.find((p) => p.id === id);
    const navigate = useNavigate();

	if (!property) {
		return (
			<div className="container mx-auto px-4 py-8 text-center">
				<h1 className="text-2xl font-bold mb-4">
					Объявление не найдено
				</h1>
				<Link
					to="/"
					className="text-blue-600 hover:text-blue-800 underline">
					Вернуться на главную
				</Link>
			</div>
		);
	}

	// Функция для обработки клика по номеру телефона
	const handlePhoneClick = () => {
		// Удаляем все нецифровые символы из номера
		const cleanPhone = property.owner.phone.replace(/\D/g, "");
		// Формируем ссылку для звонка
		window.location.href = `tel:${cleanPhone}`;
	};

	const handleGoBack = () => {
		navigate(-1);
	};

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="mb-6">
				<button
					onClick={handleGoBack}
					className="text-blue-600 hover:text-blue-800 underline cursor-pointer transition-color duration-300">
					← Назад к результатам
				</button>
			</div>

			<h1 className="text-3xl font-bold mb-2">{property.title}</h1>
			<p className="text-xl text-gray-600 mb-6">
				{property.city} •{" "}
				{property.type === "house"
					? "Дом"
					: property.type === "apartment"
					? "Квартира"
					: "Отель"}
			</p>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
				<div>
					<div className="mb-6">
						<div className="grid grid-cols-2 gap-2">
							{property.images.map((image, index) => (
								<img
									key={index}
									src={image}
									alt={`${property.title} ${index + 1}`}
									className="w-full h-48 object-cover rounded-lg custom-shadow"
								/>
							))}
						</div>
					</div>

					<div className="bg-gray-50 p-6 rounded-lg mb-6">
						<h2 className="text-xl font-semibold mb-4">
							Описание
						</h2>
						<p className="text-gray-700">{property.description}</p>
					</div>
				</div>

				<div>
					<div className="bg-white rounded-lg shadow-sm p-6 sticky top-4 custom-shadow-inset">
						<div className="flex justify-between items-start mb-6">
							<div>
								<p className="text-2xl font-bold">
									{property.price.toLocaleString()} ₽{" "}
									<span className="text-gray-500 text-lg">
										/ месяц
									</span>
								</p>
							</div>
						</div>

						<div className="grid grid-cols-3 gap-4 mb-6">
							<div className="text-center">
								<p className="text-gray-500 text-sm">
									Комнаты
								</p>
								<p className="font-medium">{property.rooms}</p>
							</div>
							<div className="text-center">
								<p className="text-gray-500 text-sm">
									Санузлы
								</p>
								<p className="font-medium">
									{property.bathrooms}
								</p>
							</div>
							<div className="text-center">
								<p className="text-gray-500 text-sm">
									Спальные места
								</p>
								<p className="font-medium">{property.beds}</p>
							</div>
						</div>

						<div className="mb-6">
							<h3 className="font-semibold mb-2">Удобства</h3>
							<div className="grid grid-cols-2 gap-2">
								{property.amenities.includes("wifi") && (
									<span>Wi-Fi</span>
								)}
								{property.amenities.includes(
									"air-conditioning"
								) && <span>Кондиционер</span>}
								{property.amenities.includes(
									"washing-machine"
								) && <span>Стиральная машина</span>}
								{property.amenities.includes("pool") && (
									<span>Бассейн</span>
								)}
								{property.amenities.includes("parking") && (
									<span>Парковка</span>
								)}
								{property.amenities.includes("kitchen") && (
									<span>Кухня</span>
								)}
								{property.amenities.includes("tv") && (
									<span>Телевизор</span>
								)}
							</div>
						</div>

						<div className="border-t pt-6">
							<h3 className="font-semibold mb-4">
								Контактная информация
							</h3>
							<div className="space-y-4">
								<div>
									<p className="text-sm text-gray-500 mb-1">
										Email
									</p>
									<p className="font-medium">
										{property.owner.email}
									</p>
								</div>
								<div>
									<p className="text-sm text-gray-500 mb-1">
										Имя
									</p>
									<p className="font-medium">
										{property.owner.name}
									</p>
								</div>
								<div>
									<p className="text-sm text-gray-500 mb-1">
										Телефон
									</p>
									<button
										onClick={handlePhoneClick}
										className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors cursor-pointer custom-shadow custom-shadow-hover">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											className="h-5 w-5"
											viewBox="0 0 20 20"
											fill="currentColor">
											<path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
										</svg>
										{property.owner.phone}
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PropertyPage;
