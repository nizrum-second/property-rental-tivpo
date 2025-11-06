export type PropertyType = "house" | "apartment" | "hotel";

export interface Property {
	id: string;
	title: string;
	city: string;
	type: PropertyType;
	price: number;
	guests: number;
	rooms: number;
	bathrooms: number;
	beds: number;
	amenities: string[];
	description: string;
	images: Array<string | ImageFile>;
	owner: {
		name: string;
		phone: string;
		email: string;
	};
}

export interface Filters {
	city: string;
	type: PropertyType | "";
	priceMin: number;
	priceMax: number | null;
	guests: number;
	rooms: number;
	bathrooms: number;
	beds: number;
	amenities: string[];
}

export interface ImageFile {
	file: File;
	preview: string;
}

export interface PropertyFormData extends Omit<Property, "id"> {
	images: Array<string | ImageFile>;
}

export interface User {
	id: number;
	name: string;
	phone: string;
	email: string | null;
	city?: string;
	avatar?: string;
}

export interface AuthState {
	user: User | null;
	isAuthChecked: boolean;
	isLoading: boolean;
	error: string | null;
}

export interface AuthActions {
	setUser: (user: User | null) => void;
	setAuthChecked: (isAuthChecked: boolean) => void;
	setLoading: (isLoading: boolean) => void;
	setError: (error: string | null) => void;
	resetUser: () => void;
	checkUserAuth: () => Promise<void>;
	login: (email: string, password: string) => Promise<void>;
	logout: () => Promise<void>;
	register: (userData: {
		name: string;
		phone: string;
		email?: string;
		city?: string;
		password: string;
	}) => Promise<User | void>;
}
