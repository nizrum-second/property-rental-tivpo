import { Link } from "react-router-dom";
import useAppStore from "../store/appStore";
import { useEffect, useState } from "react";

const Header = () => {
	const { user, logout, checkUserAuth } = useAppStore();
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	useEffect(() => {
		checkUserAuth();
	}, [checkUserAuth]);

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen);
	};

	return (
		<header className="bg-white shadow-md py-4 sticky top-0 left-0 z-10">
			<div className="container mx-auto px-4">
				<div className="flex items-center justify-between">
					<Link
						to="/"
						className="text-2xl font-bold text-blue-600">
						Аренда недвижимости
					</Link>

					{/* Бургер-кнопка для мобильных */}
					<button
						onClick={toggleMenu}
						className="md:hidden text-gray-700 focus:outline-none cursor-pointer"
						aria-label="Toggle menu">
						<svg
							className="w-6 h-6"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							xmlns="http://www.w3.org/2000/svg">
							{isMenuOpen ? (
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M6 18L18 6M6 6l12 12"
								/>
							) : (
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M4 6h16M4 12h16M4 18h16"
								/>
							)}
						</svg>
					</button>

					{/* Навигация для десктопов */}
					<div className="hidden md:flex items-center gap-4">
						{user ? (
							<>
								<Link
									to="/add-property"
									className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 whitespace-nowrap custom-shadow custom-shadow-hover">
									Добавить объявление
								</Link>
								<Link
									to="/account"
									className="text-gray-700 hover:text-blue-600 transition-color duration-300">
									Личный кабинет
								</Link>
								<button
									onClick={logout}
									className="text-gray-700 hover:text-blue-600 cursor-pointer transition-color duration-300">
									Выйти
								</button>
							</>
						) : (
							<>
								<Link
									to="/login"
									className="text-gray-700 hover:text-blue-600 transition-color duration-300">
									Войти
								</Link>
								<Link
									to="/register"
									className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 whitespace-nowrap custom-shadow custom-shadow-hover">
									Регистрация
								</Link>
							</>
						)}
					</div>
				</div>

				{/* Мобильное меню */}
				{isMenuOpen && (
					<div className="md:hidden mt-4 space-y-3 pb-2">
						{user ? (
							<>
								<Link
									to="/add-property"
									className="block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 whitespace-nowrap text-center custom-shadow custom-shadow-hover"
									onClick={() => setIsMenuOpen(false)}>
									Добавить объявление
								</Link>
								<Link
									to="/account"
									className="block text-gray-700 hover:text-blue-600 text-center py-2 transition-color duration-300"
									onClick={() => setIsMenuOpen(false)}>
									Личный кабинет
								</Link>
								<button
									onClick={() => {
										logout();
										setIsMenuOpen(false);
									}}
									className="block w-full text-gray-700 hover:text-blue-600 text-center py-2 cursor-pointer transition-color duration-300">
									Выйти
								</button>
							</>
						) : (
							<>
								<Link
									to="/login"
									className="block text-gray-700 hover:text-blue-600 text-center py-2 transition-color duration-300"
									onClick={() => setIsMenuOpen(false)}>
									Войти
								</Link>
								<Link
									to="/register"
									className="block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 whitespace-nowrap text-center custom-shadow custom-shadow-hover"
									onClick={() => setIsMenuOpen(false)}>
									Регистрация
								</Link>
							</>
						)}
					</div>
				)}
			</div>
		</header>
	);
};

export default Header;
