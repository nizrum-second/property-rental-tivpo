import { Link, Outlet, useLocation } from "react-router-dom";
import useAppStore from "../store/appStore";

const AccountLayout = () => {
	const { user } = useAppStore();
	const location = useLocation();

	if (!user) {
		return (
			<div className="text-center py-8">Необходимо авторизоваться</div>
		);
	}

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="flex flex-col md:flex-row gap-8">
				{/* Боковое меню */}
				<div className="w-full md:w-64 bg-white rounded-lg shadow-md p-4 h-fit custom-shadow">
					<div className="flex items-center gap-4 mb-6">
						{user.avatar && (
							<img
								src={user.avatar}
								alt="Аватар"
								className="w-12 h-12 rounded-full object-cover"
							/>
						)}
						<div>
							<h2 className="font-semibold">{user.name}</h2>
							<p className="text-sm text-gray-500">
								{user.email}
							</p>
						</div>
					</div>
					<nav className="space-y-2">
						<Link
							to="/account/profile"
							className={`block px-4 py-2 rounded-lg transition-all duration-300 ${
								location.pathname === "/account/profile"
									? "bg-blue-100 text-blue-600"
									: "hover:bg-gray-100"
							}`}>
							Профиль
						</Link>
						<Link
							to="/account/user-ads"
							className={`block px-4 py-2 rounded-lg transition-all duration-300 ${
								location.pathname === "/account/user-ads"
									? "bg-blue-100 text-blue-600"
									: "hover:bg-gray-100"
							}`}>
							Мои объявления
						</Link>
					</nav>
				</div>

				{/* Основное содержимое */}
				<div className="flex-1">
					<Outlet />
				</div>
			</div>
		</div>
	);
};

export default AccountLayout;
