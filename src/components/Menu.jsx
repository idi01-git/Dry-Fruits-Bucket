'use client';

import { allProducts } from '../../constants/index.js'
import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';

const Menu = () => {
	const contentRef = useRef();
	const [currentIndex, setCurrentIndex] = useState(0);

	useGSAP(() => {
		gsap.fromTo('#title', { opacity: 0 }, { opacity: 1, duration: 1 });
		gsap.fromTo('.product img', { opacity: 0, xPercent: -100 }, {
			xPercent: 0, opacity: 1, duration: 1, ease: 'power1.inOut'
		})
		gsap.fromTo('.details h2', { yPercent: 100, opacity: 0 }, {
			yPercent: 0, opacity: 100, ease: 'power1.inOut'
		})
		gsap.fromTo('.details p', { yPercent: 100, opacity: 0 }, {
			yPercent: 0, opacity: 100, ease: 'power1.inOut'
		})
	}, [currentIndex]);

	const totalProducts = allProducts.length;

	const goToSlide = (index) => {
		const newIndex = (index + totalProducts) % totalProducts;

		setCurrentIndex(newIndex);
	}

	const getProductAt = (indexOffset) => {
		return allProducts[(currentIndex + indexOffset + totalProducts) % totalProducts]
	}

	const currentProduct = getProductAt(0);
	const prevProduct = getProductAt(-1);
	const nextProduct = getProductAt(1);

	return (
		<section id="menu" aria-labelledby="menu-heading">
			<img src="/images/slider-left-leaf.png" alt="left-leaf" id="m-left-leaf" />
			<img src="/images/slider-right-leaf.png" alt="right-leaf" id="m-right-leaf" />

			<h2 id="menu-heading" className="sr-only">
				Product Menu
			</h2>

			<nav className="product-tabs" aria-label="Product Navigation">
				{allProducts.map((product, index) => {
					const isActive = index === currentIndex;

					return (
						<button key={product.id} className={`
				${isActive
								? 'text-white border-white'
								: 'text-white/50 border-white/50'}
			 `} onClick={() => goToSlide(index)}
						>
							{product.name}
						</button>
					)
				})}
			</nav>

			<div className="content">
				<div className="arrows">
					<button className="flex flex-col items-end pe-5 text-right" onClick={() => goToSlide(currentIndex - 1)}>
						<span>{prevProduct.name}</span>
						<img src="/images/right-arrow.png" alt="right-arrow" aria-hidden="true" />
					</button>

					<button className="flex flex-col items-start ps-5 text-left" onClick={() => goToSlide(currentIndex + 1)}>
						<span>{nextProduct.name}</span>
						<img src="/images/left-arrow.png" alt="left-arrow" aria-hidden="true" />
					</button>
				</div>

				<div className="product">
					<img src={currentProduct.image} className="object-contain" />
				</div>

				<div className="recipe">
					<div ref={contentRef} className="info">
						<p>Description:</p>
						<p id="title">{currentProduct.name}</p>
					</div>

					<div className="details">
						<h2>{currentProduct.title}</h2>
						<p>{currentProduct.description}</p>
					</div>
				</div>
			</div>
		</section>
	)
}
export default Menu
