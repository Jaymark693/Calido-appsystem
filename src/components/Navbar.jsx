import React from "react";
import PrimaryButton from "./PrimaryButton";

const Navbar = ({ onGetStarted }) => {
	return (
		<nav className="w-full flex justify-between items-center px-6 md:px-12 lg:px-20 xl:px-32 py-5 bg-white shadow-md sticky top-0 z-50">
			<h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
				CarBrand
			</h1>
			<div className="space-x-8 hidden md:flex items-center">
				<a
					href="#features"
					className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
				>
					Features
				</a>
				<a
					href="#about"
					className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
				>
					About
				</a>
				<a
					href="#contact"
					className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
				>
					Contact
				</a>
			</div>
					<PrimaryButton label="Get Started" variant="primary" onClick={onGetStarted} />
		</nav>
	);
};

export default Navbar;
