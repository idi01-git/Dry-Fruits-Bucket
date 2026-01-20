import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const Hero = () => {
	const videoRef = useRef();

	const isMobile = useMediaQuery({ maxWidth: 767 });

	useGSAP(() => {
		const heroSplit = new SplitText(".title", {
			type: "chars, words",
		});

		const paragraphSplit = new SplitText(".subtitle", {
			type: "lines",
		});

		// Apply text-gradient class once before animating
		heroSplit.chars.forEach((char) => char.classList.add("text-gradient"));

		gsap.from(heroSplit.chars, {
			yPercent: 100,
			duration: 1.8,
			ease: "expo.out",
			stagger: 0.06,
		});

		gsap.from(paragraphSplit.lines, {
			opacity: 0,
			yPercent: 100,
			duration: 1.8,
			ease: "expo.out",
			stagger: 0.06,
			delay: 1,
		});

		gsap
			.timeline({
				scrollTrigger: {
					trigger: "#hero",
					start: "top top",
					end: "bottom top",
					scrub: true,
				},
			})
			.to(".right-leaf", { y: 200 }, 0)
			.to(".left-leaf", { y: -200 }, 0)
			.to(".arrow", { y: 100 }, 0);

		const startValue = isMobile ? "top 50%" : "center 60%";
		const endValue = isMobile ? "120% top" : "bottom top";

		let tl = gsap.timeline({
			scrollTrigger: {
				trigger: "video",
				start: startValue,
				end: endValue,
				scrub: 1,
				pin: true,
			},
		});

		// const setVideoTime = () => {
		// 	tl.to(videoRef.current, {
		// 		currentTime: videoRef.current.duration,
		// 	});
		// };

		// if (videoRef.current.readyState >= 1) {
		// 	setVideoTime();
		// } else {
		// 	videoRef.current.onloadedmetadata = setVideoTime;
		// }
	}, []);

	return (
		<>
			<section id="hero" className="noisy">
				<h1 className="title">DRYFRUIT</h1>

				<img
					src="/images/hero-left-leaf.png"
					alt="left-leaf"
					className="left-leaf"
				/>
				<img
					src="/images/hero-right-leaf.png"
					alt="right-leaf"
					className="right-leaf"
				/>

				<div className="body">
					{/* <img src="/images/arrow.png" alt="arrow" className="arrow" /> */}

					<div className="content">
						<div className="space-y-5 hidden md:block ml-10">
							<p>Fresh. Pure. Premium.</p>
							<p className="subtitle">
								Taste the Gift <br /> of Nature
							</p>
						</div>

						<div className="view-products">
							<p className="subtitle">
								Every selection in our store is a
								blend of premium dry fruits,
								carefully sourced quality, and natural goodness
								— crafted to nourish your body and delight your&nbsp;taste&nbsp;buds.
							</p>
							<a href="#products">View Products</a>
						</div>
					</div>
				</div>
			</section>

			<div className="video absolute inset-0 hidden md:block">
				<video
					ref={videoRef}
					muted
					playsInline
					preload="auto"
					src="/videos/input2.mp4"
				/>
			</div>
		</>
	);
};

export default Hero;