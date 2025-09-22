import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Clock, Users, MapPin, Video, BookOpen } from "lucide-react";

const classes = [
  {
    id: 1,
    title: "Beginner Crochet Basics",
    type: "Online",
    duration: "2 hours",
    price: "$45",
    participants: 12,
    maxParticipants: 15,
    date: "March 15, 2025",
    time: "10:00 AM - 12:00 PM",
    image: "https://images.unsplash.com/photo-1588987617819-c04a0d4b0233?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNyb2NoZXQlMjBpdGVtc3xlbnwxfHx8fDE3NTg1MjQ5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Perfect for complete beginners. Learn basic stitches and create your first project."
  },
  {
    id: 2,
    title: "Advanced Punch Needle Workshop",
    type: "In-Person",
    duration: "4 hours",
    price: "$85",
    participants: 6,
    maxParticipants: 8,
    date: "March 20, 2025",
    time: "1:00 PM - 5:00 PM",
    image: "https://images.unsplash.com/photo-1723074832961-397744da2380?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMHdvcmtzaG9wJTIwc3R1ZGlvfGVufDF8fHx8MTc1ODUyNDkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Master advanced techniques and create intricate punch needle art pieces."
  },
  {
    id: 3,
    title: "Color Theory for Crafters",
    type: "Online",
    duration: "1.5 hours",
    price: "$35",
    participants: 18,
    maxParticipants: 25,
    date: "March 25, 2025",
    time: "7:00 PM - 8:30 PM",
    image: "https://images.unsplash.com/photo-1594491837273-3d7438f1d636?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHlhcm4lMjBiYWxsc3xlbnwxfHx8fDE3NTg1MjQ5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Learn how to choose and combine colors that make your projects stand out."
  },
  {
    id: 4,
    title: "Granny Square Masterclass",
    type: "In-Person",
    duration: "3 hours",
    price: "$65",
    participants: 8,
    maxParticipants: 12,
    date: "April 2, 2025",
    time: "10:00 AM - 1:00 PM",
    image: "https://images.unsplash.com/photo-1630191631464-24a005b8cfda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9jaGV0JTIwaG9va3MlMjB0b29sc3xlbnwxfHx8fDE3NTg1MjQ5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "From basic to complex granny squares - join different patterns together."
  }
];

export function Classes() {
  return (
    <section id="classes" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-primary">Crochet Classes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our expert-led classes and take your crochet and punch needle skills to the next level. 
            Available both online and in-person.
          </p>
        </div>

        {/* Class Types */}
        <div className="flex justify-center gap-4 mb-12">
          <Badge variant="outline" className="px-6 py-3 text-base">
            <Video className="h-4 w-4 mr-2" />
            Online Classes
          </Badge>
          <Badge variant="outline" className="px-6 py-3 text-base">
            <MapPin className="h-4 w-4 mr-2" />
            In-Person Workshops
          </Badge>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {classes.map((classItem) => (
            <Card key={classItem.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <ImageWithFallback
                    src={classItem.image}
                    alt={classItem.title}
                    className="w-full h-48 md:h-full object-cover"
                  />
                </div>
                <div className="p-6 md:w-2/3">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl text-primary">{classItem.title}</h3>
                    <Badge 
                      variant={classItem.type === 'Online' ? 'default' : 'secondary'}
                      className={classItem.type === 'Online' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}
                    >
                      {classItem.type}
                    </Badge>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">{classItem.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      {classItem.date}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-2" />
                      {classItem.time} ({classItem.duration})
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-2" />
                      {classItem.participants}/{classItem.maxParticipants} participants
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl text-primary">{classItem.price}</span>
                    <Button 
                      className="bg-pink-600 hover:bg-pink-700 text-white"
                      disabled={classItem.participants >= classItem.maxParticipants}
                    >
                      {classItem.participants >= classItem.maxParticipants ? 'Class Full' : 'Book Now'}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-lg p-8 text-center">
          <BookOpen className="h-12 w-12 text-pink-600 mx-auto mb-4" />
          <h3 className="text-xl mb-4 text-primary">Can't Find What You're Looking For?</h3>
          <p className="text-muted-foreground mb-6">
            We offer custom private lessons and group workshops tailored to your specific needs and skill level.
          </p>
          <Button variant="outline" size="lg" className="border-pink-600 text-pink-600 hover:bg-pink-50">
            Contact Us for Custom Classes
          </Button>
        </div>
      </div>
    </section>
  );
}