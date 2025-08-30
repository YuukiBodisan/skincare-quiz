import { useEffect, useState } from "react";
import { useQuiz } from "../hooks/useQuiz";
import type { Product } from "../types/products.types";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { Link } from "react-router";
import "swiper/scss";
import "swiper/scss/navigation";
import "swiper/scss/pagination";
import { ArrowPrev } from "./ArrowPrev";
import { ArrowNext } from "./ArrowNext";
import { Heart } from "./Heart";

const API_URL = "https://jeval.com.au/collections/hair-care/products.json?page=1";

type ProductResponse = { products: Product[] };

export const Results = () => {
	const { answers } = useQuiz();
	const [products, setProducts] = useState<Product[]>([]);
	const [wishlist, setWishlist] = useState<number[]>([]);
	const [savedAnswers, setSavedAnswers] = useState<Record<string, string>>({});
	const [wishlistLoaded, setWishlistLoaded] = useState(false);

	// [Note]: Load wishlist + saved answers from localStorage
	useEffect(() => {
		const savedWishlist = localStorage.getItem("wishlist");
		if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

		const savedAns = localStorage.getItem("answers");
		if (savedAns) setSavedAnswers(JSON.parse(savedAns));

		setWishlistLoaded(true);
	}, []);

	// [Note]: Save wishlist to localStorage
	useEffect(() => {
		if (!wishlistLoaded) return;
		localStorage.setItem("wishlist", JSON.stringify(wishlist));
	}, [wishlist, wishlistLoaded]);

	// [Note]: Save new answers after quiz
	useEffect(() => {
		if (Object.keys(answers).length > 0) {
			localStorage.setItem("answers", JSON.stringify(answers));
			setSavedAnswers(answers);
		}
	}, [answers]);

	// [Note]: Load and filter products
	useEffect(() => {
		const loadProducts = async () => {
			try {
				const { data } = await axios.get<ProductResponse>(API_URL);
				const all = data.products;

				const currentAnswers = Object.keys(answers).length > 0 ? answers : savedAnswers;
				const answersValues = Object.values(currentAnswers).map((a) => a.toLowerCase());

				const wishlistProducts = all.filter((p) => wishlist.includes(p.id));

				const filteredProducts = answersValues.length
					? all.filter(
							(p) =>
								!wishlist.includes(p.id) &&
								answersValues.some(
									(ans) =>
										p.title.toLowerCase().includes(ans) ||
										p.body_html.toLowerCase().includes(ans) ||
										p.tags.some((tag) => tag.toLowerCase().includes(ans))
								)
					  )
					: all.filter((p) => !wishlist.includes(p.id));

				const sorted = [...wishlistProducts, ...filteredProducts];
				setProducts(sorted);
			} catch (error) {
				console.error("Error loading products", error);
			}
		};

		if (wishlistLoaded) loadProducts();
	}, [answers, wishlist, savedAnswers, wishlistLoaded]);

	// Toggle wishlist
	const toggleWishlist = (id: number) => {
		setWishlist((prev) => (prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]));
	};

	return (
		<div className='results-page'>
			<div className='results-wrapper'>
				<div className='info'>
					<div className='text'>
						<h2>Build your everyday self care routine.</h2>
						<p>
							Perfect for if you're looking for soft, nourished skin, our moisturizing body washes are made with
							skin-natural nutrients that work with your skin to replenish moisture. With a light formula, the bubbly
							lather leaves your skin feeling cleansed and cared for. And by choosing relaxing fragrances you can add a
							moment of calm to the end of your day.
						</p>
						<Link to='/' className='btn'>
							Retake the quiz
						</Link>
					</div>
				</div>

				<div className='products'>
					<div className='custom-prev'>
						<ArrowPrev />
					</div>
					<Swiper
						modules={[Navigation, Pagination]}
						slidesPerView={1}
						spaceBetween={36}
						slidesPerGroup={1}
						navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
						pagination={{ clickable: true }}
						breakpoints={{
							640: { slidesPerView: 1 },
							768: { slidesPerView: 2 },
							1024: { slidesPerView: 3 },
						}}
					>
						<SwiperSlide className='product-card'>
							<div className='daily'>
								<div className='wrapper'>
									<h3>Daily routine</h3>
									<p>
										Perfect for if you're looking for soft, nourished skin, our moisturizing body washes are made with
										skin-natural nutrients that work with your skin to replenish moisture. With a light formula, the
										bubbly lather leaves your skin feeling cleansed and cared for. And by choosing relaxing fragrances
										you can add a moment of calm to the end of your day.
									</p>
								</div>
							</div>
						</SwiperSlide>

						{products.map((p) => (
							<SwiperSlide key={p.id} className='product-card'>
								<div className='image'>
									<img src={p.images[0]?.src} alt={p.title} />
								</div>
								<h3>{p.title.split(" ").slice(0, 3).join(" ")}</h3>
								<p>${p.variants[0]?.price}</p>
								<button
									className={`wishlist ${wishlist.includes(p.id) ? "active" : ""}`}
									onClick={() => toggleWishlist(p.id)}
								>
									<Heart className={wishlist.includes(p.id) ? "active" : ""} />
								</button>
							</SwiperSlide>
						))}
					</Swiper>
					<div className='custom-next'>
						<ArrowNext />
					</div>
				</div>
			</div>
		</div>
	);
};
