import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAppStore from "../store/appStore";

const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const { login, isLoading, error } = useAppStore();
	const navigate = useNavigate();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		await login(email, password);
		navigate("/");
	};

	return (
		<div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-md w-full space-y-8">
				<div>
					<h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
						Вход в аккаунт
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
								htmlFor="email"
								className="sr-only">
								Email
							</label>
							<input
								id="email"
								name="email"
								type="email"
								autoComplete="email"
								required
								className="appearance-none relative block w-full px-4 py-2 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 custom-shadow-inset"
								placeholder="Email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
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
								autoComplete="current-password"
								required
								className="appearance-none relative block w-full px-4 py-2 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 custom-shadow-inset"
								placeholder="Пароль"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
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
							{isLoading ? "Вход..." : "Войти"} 
						</button>
					</div>
				</form>
				<div className="text-center">
					<Link
						to="/register"
						className="font-medium text-blue-600 hover:text-blue-500 transition-color duration-300">
						Нет аккаунта? Зарегистрируйтесь
					</Link>
				</div>
			</div>
		</div>
	);
};

export default LoginPage;
