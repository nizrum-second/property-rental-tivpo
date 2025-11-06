import { create } from "zustand";
import type {
	User,
	AuthState,
	AuthActions,
	Property,
	Filters,
} from "../types/types";
import {
	getCookie,
	ACCESS_TOKEN,
	deleteCookie,
	setCookie,
} from "../utils/cookie";

interface AppState extends AuthState {
	// Auth properties
	user: User | null;
	isAuthChecked: boolean;
	isLoading: boolean;
	error: string | null;

	// Property properties
	properties: Property[];
	filters: Filters;
}

interface AppActions extends AuthActions {
	// Auth actions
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
	}) => Promise<User>;
	updateUser: (userData: Partial<User>) => void;

	// Property actions
	addProperty: (property: Omit<Property, "id">) => void;
	updateProperty: (id: string, property: Omit<Property, "id">) => void;
	updateFilters: (newFilters: Partial<Filters>) => void;
	resetFilters: () => void;
}

const useAppStore = create<AppState & AppActions>((set) => ({
	// Auth state
	user: null,
	isAuthChecked: false,
	isLoading: false,
	error: null,

	// Property state
	properties: [
		{
			id: "1",
			title: "Уютная квартира в центре",
			city: "Москва",
			type: "apartment",
			price: 35000,
			guests: 4,
			rooms: 2,
			bathrooms: 1,
			beds: 3,
			amenities: ["wifi", "air-conditioning", "washing-machine", "tv"],
			description:
				"Прекрасная квартира в центре города с видом на парк. Идеально подходит для семьи или компании друзей.",
			images: [
				"https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
				"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
			],
			owner: {
				name: "Иван Иванов",
				phone: "+7 (123) 456-7890",
				email: "nizrum@mail.ru",
			},
		},
		{
			id: "2",
			title: "Загородный дом у озера",
			city: "Тольятти",
			type: "house",
			price: 80000,
			guests: 6,
			rooms: 4,
			bathrooms: 2,
			beds: 6,
			amenities: [
				"wifi",
				"air-conditioning",
				"washing-machine",
				"pool",
				"parking",
				"kitchen",
			],
			description:
				"Просторный дом с выходом к озеру и баней. Большая территория, мангальная зона, детская площадка.",
			images: [
				"https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
				"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
			],
			owner: {
				name: "Семён Мурзин",
				phone: "89123456789",
				email: "nizr1um@mail.ru",
			},
		},
		{
			id: "3",
			title: "Современный лофт в центре",
			city: "Санкт-Петербург",
			type: "apartment",
			price: 45000,
			guests: 3,
			rooms: 1,
			bathrooms: 1,
			beds: 2,
			amenities: ["wifi", "air-conditioning", "tv", "kitchen"],
			description:
				"Стильный лофт в историческом центре с панорамными окнами. Полностью оборудованная кухня.",
			images: [
				"https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
				"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
			],
			owner: {
				name: "Анна Смирнова",
				phone: "+7 (111) 222-3333",
				email: "anna@example.com",
			},
		},
		{
			id: "4",
			title: "Комфортабельный номер в отеле",
			city: "Сочи",
			type: "hotel",
			price: 60000,
			guests: 2,
			rooms: 1,
			bathrooms: 1,
			beds: 1,
			amenities: ["wifi", "air-conditioning", "tv", "pool", "parking"],
			description:
				"Номер в 5-звездочном отеле с видом на море. Завтрак включен в стоимость.",
			images: [
				"https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
				"https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
			],
			owner: {
				name: 'Отель "Морской бриз"',
				phone: "+7 (800) 123-4567",
				email: "hotel@example.com",
			},
		},
		{
			id: "5",
			title: "Коттедж в лесу",
			city: "Петрозаводск",
			type: "house",
			price: 55000,
			guests: 5,
			rooms: 3,
			bathrooms: 1,
			beds: 4,
			amenities: ["wifi", "washing-machine", "kitchen", "parking"],
			description:
				"Уютный деревянный коттедж в сосновом лесу. Баня, мангал, тишина и покой.",
			images: [
				"https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
				"https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
			],
			owner: {
				name: "Сергей Николаев",
				phone: "+7 (555) 123-4567",
				email: "sergey@example.com",
			},
		},
		{
			id: "6",
			title: "Квартира с ремонтом",
			city: "Екатеринбург",
			type: "apartment",
			price: 28000,
			guests: 3,
			rooms: 2,
			bathrooms: 1,
			beds: 2,
			amenities: [
				"wifi",
				"air-conditioning",
				"washing-machine",
				"tv",
				"kitchen",
			],
			description:
				"Свежий ремонт, новая мебель и техника. Рядом метро и торговый центр.",
			images: [
				"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
				"https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
			],
			owner: {
				name: "Мария Кузнецова",
				phone: "+7 (333) 444-5555",
				email: "maria@example.com",
			},
		},
		{
			id: "7",
			title: "Вилла у моря",
			city: "Севастополь",
			type: "house",
			price: 120000,
			guests: 8,
			rooms: 5,
			bathrooms: 3,
			beds: 8,
			amenities: [
				"wifi",
				"air-conditioning",
				"pool",
				"parking",
				"kitchen",
				"washing-machine",
			],
			description:
				"Роскошная вилла с частным пляжем. Открытый бассейн, сад, вид на море.",
			images: [
				"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
				"https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
			],
			owner: {
				name: "Александр Васильев",
				phone: "+7 (777) 888-9999",
				email: "alex@example.com",
			},
		},
		{
			id: "8",
			title: "Студия в новостройке",
			city: "Новосибирск",
			type: "apartment",
			price: 22000,
			guests: 2,
			rooms: 1,
			bathrooms: 1,
			beds: 1,
			amenities: ["wifi", "tv", "kitchen"],
			description:
				"Новая студия с современным ремонтом. Все необходимое для комфортного проживания.",
			images: [
				"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
				"https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
			],
			owner: {
				name: "Дмитрий Соколов",
				phone: "+7 (999) 111-2222",
				email: "dmitry@example.com",
			},
		},
		{
			id: "9",
			title: "Гостевой домик",
			city: "Владимир",
			type: "house",
			price: 40000,
			guests: 4,
			rooms: 2,
			bathrooms: 1,
			beds: 3,
			amenities: ["wifi", "kitchen", "parking"],
			description:
				"Уютный домик в историческом месте. Идеально для знакомства с достопримечательностями.",
			images: [
				"https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
				"https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
			],
			owner: {
				name: "Ольга Иванова",
				phone: "+7 (444) 555-6666",
				email: "olga@example.com",
			},
		},
		{
			id: "10",
			title: "Апартаменты бизнес-класса",
			city: "Москва",
			type: "apartment",
			price: 70000,
			guests: 5,
			rooms: 2,
			bathrooms: 2,
			beds: 3,
			amenities: [
				"wifi",
				"air-conditioning",
				"washing-machine",
				"tv",
				"parking",
				"kitchen",
			],
			description:
				"Просторные апартаменты в деловом центре. Консьерж-сервис, подземный паркинг.",
			images: [
				"https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
				"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
			],
			owner: {
				name: 'Апарт-отель "Престиж"',
				phone: "+7 (495) 123-4567",
				email: "prestige@example.com",
			},
		},
	],
	filters: {
		city: "",
		type: "",
		priceMin: 0,
		priceMax: null,
		guests: 1,
		rooms: 0,
		bathrooms: 0,
		beds: 0,
		amenities: [],
	},

	// Auth actions
	setUser: (user: User | null) => set({ user }),
	setAuthChecked: (isAuthChecked: boolean) => set({ isAuthChecked }),
	setLoading: (isLoading: boolean) => set({ isLoading }),
	setError: (error: string | null) => set({ error }),
	resetUser: () =>
		set({
			user: null,
			isAuthChecked: false,
			isLoading: false,
			error: null,
		}),

	checkUserAuth: async () => {
		set({ isLoading: true });
		try {
			const token = getCookie(ACCESS_TOKEN);
			if (token) {
				const userData = await fetchUserData();
				set({ user: userData, isAuthChecked: true, error: null });
			} else {
				set({ isAuthChecked: true, user: null });
			}
		} catch (error) {
			deleteCookie(ACCESS_TOKEN);
			set({
				user: null,
				isAuthChecked: true,
				error: "Ошибка авторизации",
			});
		} finally {
			set({ isLoading: false });
		}
	},

	login: async (_email: string, _password: string) => {
		set({ isLoading: true });
		try {
			const mockToken = "mock_jwt_token";
			setCookie(ACCESS_TOKEN, mockToken, 7);
			const userData = await fetchUserData();
			set({ user: userData, isAuthChecked: true, error: null });
		} catch (error) {
			set({ error: "Неверный email или пароль" });
		} finally {
			set({ isLoading: false });
		}
	},

	logout: async () => {
		try {
			deleteCookie(ACCESS_TOKEN);
			set({ user: null, isAuthChecked: false, error: null });
		} catch (error) {
			set({ error: "Ошибка при выходе из системы" });
		}
	},

	register: async (userData) => {
		set({ isLoading: true });
		try {
			await new Promise((resolve) => setTimeout(resolve, 1000));
			const newUser = {
				id: Math.floor(Math.random() * 10000),
				name: userData.name,
				phone: userData.phone,
				email: userData.email || null,
				city: userData.city || undefined,
				avatar: "https://i.pinimg.com/originals/ae/9b/ae/ae9bae263ed27be66a775eff13e603c5.jpg",
			};
			set({ user: newUser, isAuthChecked: true, error: null });
			return newUser;
		} catch (error) {
			set({ error: "Ошибка при регистрации" });
			throw error;
		} finally {
			set({ isLoading: false });
		}
	},

	updateUser: (userData) => {
		set((state) => ({
			user: state.user ? { ...state.user, ...userData } : null,
		}));
	},

	// Property actions
	addProperty: (property) => {
		const propertyToAdd = {
			...property,
			id: Date.now().toString(),
			images: property.images,
		};
		set((state) => ({
			properties: [...state.properties, propertyToAdd],
		}));
	},

	updateProperty: (id, property) => {
		set((state) => ({
			properties: state.properties.map((p) =>
				p.id === id ? { ...property, id } : p
			),
		}));
	},

	updateFilters: (newFilters) =>
		set((state) => ({
			filters: {
				...state.filters,
				...newFilters,
			},
		})),

	resetFilters: () =>
		set({
			filters: {
				city: "",
				type: "",
				priceMin: 0,
				priceMax: null,
				guests: 1,
				rooms: 0,
				bathrooms: 0,
				beds: 0,
				amenities: [],
			},
		}),
}));

// Заглушка для получения данных пользователя
const fetchUserData = async (): Promise<User> => {
	return {
		id: 1,
		name: "Семён Мурзин",
		phone: "89123456789",
		email: "nizrum@mail.ru",
		city: "Тольятти",
		avatar: "https://i.ibb.co/fdQ5mGPH/Chat-GPT-Image-May-27-2025-05-17-42-PM.png",
	};
};

export default useAppStore;
