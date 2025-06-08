import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import c1 from "../assets/ServiceType/c1.webp";
import c2 from "../assets/ServiceType/c2.webp";
import c4 from "../assets/ServiceType/c4.webp";
import c3 from "../assets/ServiceType/c3.webp";
import c6 from "../assets/ServiceType/c6.webp";

const clients = [
	{
		img: c4,
		name: "Goderaj Infinity",
		desc: "Annual maintenance for general pest control for Goderaj Infinity premises",
	},
	{
		img: c1,
		name: "Goverment Hotel Catering",
		desc: "Annual maintenance for general pest control for Hotel Catering Pune premises",
	},
	{
		img: c2,
		name: "JM Four Hotel Pune",
		desc: "Annual maintenance for general pest control for JM Four Hotel Pune premises",
	},
	{
		img: c3,
		name: "Tudip Technologies",
		desc: "Annual maintenance for general pest control for Tudip Technologies premises",
	
	},
	{
		img: c6,
		name: "Manufacturing Industries water purification plant",
		desc: "Pest control services for manufacturing industries water purification plant",
	},
];

function Client() {
	return (
		<div className="bg-gradient-to-br from-green-50 via-white to-green-100 py-10">
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
				<h1 className="text-4xl sm:text-5xl font-extrabold text-green-800 text-center mb-2 tracking-tight font-serif drop-shadow-lg">
					Our valued clients
				</h1>
				<p className="text-lg sm:text-xl text-green-700 text-center mb-8 font-medium font-sans">
					Trusted by leading organizations for reliable, long-term pest control
					solutions.
				</p>

				{/* Mobile Carousel: Square images, lazy loading */}
				<div className="md:hidden">
					<Carousel
						showArrows={true}
						showStatus={false}
						showThumbs={false}
						infiniteLoop={true}
						autoPlay={true}
						interval={3000}
						swipeable={true}
						emulateTouch={true}
						className="rounded-xl"
					>
						{clients.map((client, idx) => (
							<div key={idx} className="flex flex-col items-center">
								<img
									src={client.img}
									alt={client.name}
									loading="lazy"
									className="w-56 h-56 object-cover rounded-xl shadow-lg"
									style={{
										aspectRatio: "1 / 1",
										maxWidth: "100%",
										maxHeight: 224,
									}}
								/>
								<p className="mt-4 text-xl font-bold text-green-900 font-serif text-center">
									{client.name}
								</p>
								<p className="text-green-700 text-base px-2 text-center font-sans">
									{client.desc}
								</p>
							</div>
						))}
					</Carousel>
				</div>

				{/* Desktop Grid: Square images, lazy loading */}
				<div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-10 mt-8">
					{clients.map((client, idx) => (
						<div key={idx} className="flex flex-col items-center">
							<img
								src={client.img}
								alt={client.name}
								loading="lazy"
								className="w-44 h-44 object-cover rounded-xl shadow-lg"
								style={{
									aspectRatio: "1 / 1",
									maxWidth: "100%",
									maxHeight: 176,
								}}
							/>
							<p className="mt-4 text-xl font-bold text-green-900 font-serif text-center">
								{client.name}
							</p>
							<p className="text-green-700 text-base px-2 text-center font-sans">
								{client.desc}
							</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default Client;