import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAppStore from "../store/appStore";

const RegisterPage = () => {
	const [formData, setFormData] = useState({
		name: "",
		phone: "",
		email: "",
		city: "",
		password: "",
	});
	const { register, isLoading, error } = useAppStore();
	const navigate = useNavigate();

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		await register(formData);
		navigate("/");
	};

	return (
		<div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-md w-full space-y-8">
				<div>
					<h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
						Регистрация
					</h2>
				</div>
				{error && (
					<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
						{error}
					</div>
				)}
				<form
					className="mt-8 space-y-6"
					onSubmit={handleSubmit}>
					<div className="rounded-md space-y-4">
						<div>
							<label
								htmlFor="name"
								className="sr-only">
								Имя
							</label>
							<input
								id="name"
								name="name"
								type="text"
								required
								className="appearance-none relative block w-full px-4 py-2 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 custom-shadow-inset"
								placeholder="Имя"
								value={formData.name}
								onChange={handleChange}
							/>
						</div>
						<div>
							<label
								htmlFor="phone"
								className="sr-only">
								Телефон
							</label>
							<input
								id="phone"
								name="phone"
								type="tel"
								required
								className="appearance-none relative block w-full px-4 py-2 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 custom-shadow-inset"
								placeholder="Телефон"
								value={formData.phone}
								onChange={handleChange}
							/>
						</div>
						<div>
							<label
								htmlFor="email"
								className="sr-only">
								Email
							</label>
							<input
								id="email"
								name="email"
								type="email"
								className="appearance-none relative block w-full px-4 py-2 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 custom-shadow-inset"
								placeholder="Email (необязательно)"
								value={formData.email}
								onChange={handleChange}
							/>
						</div>
						<div>
							<label
								htmlFor="city"
								className="sr-only">
								Город
							</label>
							<input
								id="city"
								name="city"
								type="text"
								className="appearance-none relative block w-full px-4 py-2 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 custom-shadow-inset"
								placeholder="Город (необязательно)"
								value={formData.city}
								onChange={handleChange}
							/>
						</div>
						<div>
							<label
								htmlFor="password"
								className="sr-only">
								Пароль
							</label>
							<input
								id="password"
								name="password"
								type="password"
								required
								className="appearance-none relative block w-full px-3 py-2 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 custom-shadow-inset"
								placeholder="Пароль"
								value={formData.password}
								onChange={handleChange}
							/>
						</div>
					</div>

					<div>
						<button
							type="submit"
							disabled={isLoading}
							className={`group relative w-full flex justify-center py-2 px-4 border border-transparent font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer custom-shadow custom-shadow-hover ${
								isLoading
									? "opacity-50 cursor-not-allowed"
									: ""
							}`}>
							{isLoading
								? "Регистрация..."
								: "Зарегистрироваться"}
						</button>
					</div>
				</form>
				<div className="text-center">
					<Link
						to="/login"
						className="font-medium text-blue-600 hover:text-blue-500 transition-color duration-300">
						Уже есть аккаунт? Войдите
					</Link>
				</div>
			</div>
		</div>
	);
};

export default RegisterPage;
