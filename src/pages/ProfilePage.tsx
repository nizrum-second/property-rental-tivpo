import { useState } from "react";
import useAppStore from "../store/appStore";

const ProfilePage = () => {
	const { user, setUser } = useAppStore();
	const [editMode, setEditMode] = useState(false);
	const [formData, setFormData] = useState({
		name: user?.name || "",
		phone: user?.phone || "",
		email: user?.email || "",
		avatar: user?.avatar || "",
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files[0]) {
			const file = e.target.files[0];
			const reader = new FileReader();
			reader.onloadend = () => {
				setFormData((prev) => ({
					...prev,
					avatar: reader.result as string,
				}));
			};
			reader.readAsDataURL(file);
		}
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (user) {
			const updatedUser = {
				...user,
				name: formData.name,
				phone: formData.phone,
				email: formData.email,
				avatar: formData.avatar,
			};
			setUser(updatedUser);
			setEditMode(false);
		}
	};

	if (!user) {
		return <div className="text-center py-8">Пользователь не найден</div>;
	}

	return (
		<div className="bg-white rounded-lg shadow-md p-6 custom-shadow">
			<div className="flex justify-between items-center mb-6 flex-wrap">
				<h1 className="text-2xl font-bold">Профиль</h1>
				{!editMode && (
					<button
						onClick={() => setEditMode(true)}
						className="text-sm sm:text-base bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-blue-700 cursor-pointer custom-shadow custom-shadow-hover">
						Редактировать
					</button>
				)}
			</div>

			{editMode ? (
				<form
					onSubmit={handleSubmit}
					className="space-y-4">
					<div className="flex flex-col items-center mb-6">
						<img
							src={
								formData.avatar ||
								"https://via.placeholder.com/150"
							}
							alt="Аватар"
							className="w-32 h-32 rounded-full object-cover mb-4"
						/>
						<label className="bg-gray-100 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-200 custom-shadow custom-shadow-hover">
							Изменить фото
							<input
								type="file"
								accept="image/*"
								onChange={handleAvatarChange}
								className="hidden"
							/>
						</label>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Имя
							</label>
							<input
								type="text"
								name="name"
								value={formData.name}
								onChange={handleChange}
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
								name="phone"
								value={formData.phone}
								onChange={handleChange}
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
								name="email"
								value={formData.email}
								onChange={handleChange}
								className="rounded-lg px-4 py-2 w-full custom-shadow-inset"
								required
							/>
						</div>
					</div>

					<div className="flex justify-end gap-2 pt-4">
						<button
							type="button"
							onClick={() => setEditMode(false)}
							className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-200 cursor-pointer custom-shadow custom-shadow-hover">
							Отмена
						</button>
						<button
							type="submit"
							className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 cursor-pointer custom-shadow custom-shadow-hover">
							Сохранить
						</button>
					</div>
				</form>
			) : (
				<div className="space-y-4">
					<div className="flex justify-center mb-6">
						<img
							src={
								user.avatar ||
								"https://via.placeholder.com/150"
							}
							alt="Аватар"
							className="w-32 h-32 rounded-full object-cover"
						/>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div>
							<p className="text-sm text-gray-500">Имя</p>
							<p className="font-medium">{user.name}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500">Телефон</p>
							<p className="font-medium">{user.phone}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500">Email</p>
							<p className="font-medium">{user.email}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500">Город</p>
							<p className="font-medium">
								{user.city || "Не указан"}
							</p>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default ProfilePage;
