export type Product = {
	id: number;
	handle: string;
	title: string;
	body_html: string;
	tags: string[];
	images: { src: string }[];
	variants: { price: string }[];
};
