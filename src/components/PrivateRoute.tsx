import { useEffect, type JSX } from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAppStore from "../store/appStore";

const PrivateRoute = ({ children }: { children: JSX.Element }) => {
	const location = useLocation();
	const { user, isAuthChecked, checkUserAuth, error } = useAppStore();

	useEffect(() => {
		if (!isAuthChecked) {
			checkUserAuth().finally(() => {
				// После проверки авторизации isAuthChecked обновится автоматически
			});
		}
	}, [isAuthChecked, checkUserAuth]);

	if (error) {
		return (
			<div className="text-center py-8 text-red-500">
				Ошибка проверки авторизации: {error}
			</div>
		);
	}

	if (!isAuthChecked) {
		return <div className="text-center py-8">Проверка авторизации...</div>;
	}

	return user ? (
		children
	) : (
		<Navigate
			to="/login"
			state={{ from: location }}
			replace
		/>
	);
};

export default PrivateRoute;
