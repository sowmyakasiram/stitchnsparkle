import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Clock, Users, Star } from "lucide-react";

const classes = [
	{
		id: 1,
		title: "Beginner Crochet Course",
		description:
			"Learn the basics of crochet including chain stitch, single crochet, and double crochet. Perfect for complete beginners!",
		duration: "4 weeks",
		price: "₹999",
		level: "Beginner",
		type: "Online",
		participants: 12,
		maxParticipants: 20,
		image:
			"https://images.unsplash.com/photo-1588987617819-c04a0d4b0233?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9jaGV0JTIwY2xhc3N8ZW58MXx8fHwxNzU4NTI0OTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
	},
	{
		id: 2,
		title: "Advanced Amigurumi Workshop",
		description:
			"Master the art of creating 3D crochet figures. Learn advanced techniques and create adorable characters.",
		duration: "6 weeks",
		price: "₹2499",
		level: "Advanced",
		type: "Online",
		participants: 8,
		maxParticipants: 15,
		image:
			"https://images.unsplash.com/photo-1611923134239-14cb7df49ad3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWlndXJ1bWklMjBjcm9jaGV0fGVufDF8fHx8MTc1ODUyNDkzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
	},
	{
		id: 3,
		title: "Macrame Wall Hanging",
		description:
			"Create beautiful wall decorations using macrame techniques. Learn various knots and patterns.",
		duration: "3 weeks",
		price: "₹999",
		level: "Intermediate",
		type: "Online",
		participants: 15,
		maxParticipants: 18,
		image:
			"https://images.unsplash.com/photo-1600428234292-4c8f839d9b12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMG1hY3JhbWV8ZW58MXx8fHwxNzU4NTI0OTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
	},
];

export function Classes() {
	return (
		<section id="classes" className="py-20 bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-12">
					<h2 className="text-3xl md:text-4xl mb-4 text-primary">
						Online Classes
					</h2>
					<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
						Learn handicraft techniques from the comfort of your home with our
						comprehensive online courses.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{classes.map((classItem) => (
						<Card
							key={classItem.id}
							className="overflow-hidden hover:shadow-lg transition-shadow duration-300"
						>
							<div className="relative">
								<ImageWithFallback
									src={classItem.image}
									alt={classItem.title}
									className="w-full h-48 object-cover"
								/>
								<div className="absolute top-4 left-4">
									<Badge
										variant={
											classItem.type === "Online"
												? "default"
												: "secondary"
										}
										className={
											classItem.type === "Online"
												? "bg-green-600 hover:bg-green-700"
												: ""
										}
									>
										{classItem.type}
									</Badge>
								</div>
								<div className="absolute top-4 right-4">
									<Badge variant="outline" className="bg-white/90">
										{classItem.level}
									</Badge>
								</div>
							</div>
							<div className="p-6">
								<h3 className="text-xl mb-2 text-primary">
									{classItem.title}
								</h3>
								<p className="text-muted-foreground text-sm mb-4">
									{classItem.description}
								</p>

								<div className="flex items-center justify-between mb-4">
									<div className="flex items-center space-x-1 text-muted-foreground">
										<Clock className="h-4 w-4" />
										<span className="text-sm">{classItem.duration}</span>
									</div>
									<div className="flex items-center space-x-1 text-muted-foreground">
										<Users className="h-4 w-4" />
										<span className="text-sm">
											{classItem.participants}/
											{classItem.maxParticipants} participants
										</span>
									</div>
								</div>

								<div className="flex items-center justify-between">
									<div className="text-2xl font-bold text-primary">
										{classItem.price}
									</div>
									<Button
										size="sm"
										disabled={
											classItem.participants >= classItem.maxParticipants
										}
									>
										{classItem.participants >= classItem.maxParticipants
											? "Full"
											: "Enroll Now"}
									</Button>
								</div>
							</div>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}