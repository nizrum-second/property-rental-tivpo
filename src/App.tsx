import {
	BrowserRouter as Router,
	Routes,
	Route,
	Navigate,
} from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import PropertyPage from "./pages/PropertyPage";
import AddPropertyPage from "./pages/AddPropertyPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import PrivateRoute from "./components/PrivateRoute";
import AccountLayout from "./components/AccountLayout";
import ProfilePage from "./pages/ProfilePage";
import UserAdsPage from "./pages/UserAdsPage";

const App = () => {
	return (
		<Router>
			<div className="min-h-screen bg-gray-50">
				<Header />
				<main>
					<Routes>
						<Route path="/" element={<HomePage />} />
						<Route path="/property/:id" element={<PropertyPage />} />
						<Route path="/login" element={<LoginPage />} />
						<Route path="/register" element={<RegisterPage />} />
						<Route path="/add-property"
							element={
								<PrivateRoute>
									<AddPropertyPage />
								</PrivateRoute>
							}
						/>
						<Route path="/account"
							element={
								<PrivateRoute>
									<AccountLayout />
								</PrivateRoute>
							}>
							<Route path="profile" element={<ProfilePage />} />
							<Route path="user-ads" element={<UserAdsPage />} />
							<Route index element={ <Navigate to="profile" replace /> } />
						</Route>
					</Routes>
				</main>
			</div>
		</Router>
	);
};

export default App;
