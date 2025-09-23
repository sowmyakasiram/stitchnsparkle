import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<header className="bg-white shadow-sm sticky top-0 z-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					<div className="flex items-center space-x-3">
						<img
							src="/images/stitchnsparklelogo.jpg"
							alt="Stitch 'N' Sparkle Logo"
							className="h-12 w-12 rounded-full object-cover"
							onLoad={() => console.log("Logo loaded successfully")}
							onError={(e) => {
								console.log("Logo failed to load from:", e.currentTarget.src);
								console.log("Check if file exists at: public/images/stitchnsparklelogo.jpg");
								// Fallback - hide logo if it fails to load
								e.currentTarget.style.display = 'none';
							}}
						/>
						<div className="text-xl font-bold text-primary">
							Stitch 'N' Sparkle
						</div>
					</div>

					{/* Desktop Navigation */}
					<nav className="hidden md:flex space-x-8">
						<a
							href="#home"
							className="text-muted-foreground hover:text-primary transition-colors"
						>
							Home
						</a>
						<a
							href="#gallery"
							className="text-muted-foreground hover:text-primary transition-colors"
						>
							Gallery
						</a>
						<a
							href="#shop"
							className="text-muted-foreground hover:text-primary transition-colors"
						>
							Shop
						</a>
						<a
							href="#classes"
							className="text-muted-foreground hover:text-primary transition-colors"
						>
							Classes
						</a>
						<a
							href="#contact"
							className="text-muted-foreground hover:text-primary transition-colors"
						>
							Contact
						</a>
					</nav>

					{/* Mobile menu button */}
					<div className="md:hidden">
						<button
							onClick={() => setIsMenuOpen(!isMenuOpen)}
							className="text-muted-foreground hover:text-primary"
						>
							{isMenuOpen ? (
								<X className="h-6 w-6" />
							) : (
								<Menu className="h-6 w-6" />
							)}
						</button>
					</div>
				</div>

				{/* Mobile Navigation */}
				{isMenuOpen && (
					<div className="md:hidden">
						<div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
							<a
								href="#home"
								className="block px-3 py-2 text-muted-foreground hover:text-primary"
							>
								Home
							</a>
							<a
								href="#gallery"
								className="block px-3 py-2 text-muted-foreground hover:text-primary"
							>
								Gallery
							</a>
							<a
								href="#shop"
								className="block px-3 py-2 text-muted-foreground hover:text-primary"
							>
								Shop
							</a>
							<a
								href="#classes"
								className="block px-3 py-2 text-muted-foreground hover:text-primary"
							>
								Classes
							</a>
							<a
								href="#contact"
								className="block px-3 py-2 text-muted-foreground hover:text-primary"
							>
								Contact
							</a>
						</div>
					</div>
				)}
			</div>
		</header>
	);
}