import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { popularDryFruits, lovedDryFruits } from '../../constants/index.js'

const Products = () => {
	useGSAP(() => {
		const parallaxTimeline = gsap.timeline({
			scrollTrigger: {
				trigger: '#products',
				start: 'top 30%',
				end: 'bottom 80%',
				scrub: true,
			}
		})

		parallaxTimeline
			.from('#c-left-leaf', {
				x: -100, y: 100
			})
			.from('#c-right-leaf', {
				x: 100, y: 100
			})
	})

	return (
		<section id="products" className="noisy">
			<img src="/images/cocktail-left-leaf.png" alt="l-leaf" id="c-left-leaf" />
			<img src="/images/cocktail-right-leaf.png" alt="r-leaf" id="c-right-leaf" />

			<div className="list">
				<div className="popular ml-8">
					<h2>Most popular dry fruits:</h2>

					<ul>
						{popularDryFruits.map(({ name, country, detail, price }) => (
							<li key={name}>
								<div className="md:me-28">
									<h3>{name}</h3>
									<p>{country} | {detail}</p>
								</div>
								<span>- {price}</span>
							</li>
						))}
					</ul>
				</div>

				<div className="loved mr-8">
					<h2>Most loved dry fruits:</h2>

					<ul>
						{lovedDryFruits.map(({ name, country, detail, price }) => (
							<li key={name}>
								<div className="me-28">
									<h3>{name}</h3>
									<p>{country} | {detail}</p>
								</div>
								<span>- {price}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	)
}

export default Products
