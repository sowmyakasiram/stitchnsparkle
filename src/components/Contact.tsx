import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-primary">Get In Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about our products or classes? We'd love to hear from you! 
            Reach out through any of the methods below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <div className="mb-8">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1723074832961-397744da2380?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMHdvcmtzaG9wJTIwc3R1ZGlvfGVufDF8fHx8MTc1ODUyNDkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Craft workshop contact"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-pink-100 rounded-full">
                    <Phone className="h-6 w-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="text-lg text-primary">Phone</h3>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    <p className="text-sm text-muted-foreground">Call or text us anytime</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg text-primary">Email</h3>
                    <p className="text-muted-foreground">hello@craftheart.com</p>
                    <p className="text-sm text-muted-foreground">We reply within 24 hours</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-green-100 rounded-full">
                    <MapPin className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg text-primary">Studio Location</h3>
                    <p className="text-muted-foreground">123 Craft Street</p>
                    <p className="text-muted-foreground">Artisan District, CA 90210</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-purple-100 rounded-full">
                    <Clock className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg text-primary">Hours</h3>
                    <p className="text-muted-foreground">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-muted-foreground">Saturday: 10:00 AM - 4:00 PM</p>
                    <p className="text-muted-foreground">Sunday: Closed</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="p-8">
              <h3 className="text-2xl mb-6 text-primary">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm mb-2">First Name</label>
                    <Input id="firstName" placeholder="Your first name" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm mb-2">Last Name</label>
                    <Input id="lastName" placeholder="Your last name" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm mb-2">Email Address</label>
                  <Input id="email" type="email" placeholder="your.email@example.com" />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm mb-2">Phone Number (Optional)</label>
                  <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm mb-2">Subject</label>
                  <Input id="subject" placeholder="What's this about?" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm mb-2">Message</label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us about your project, questions, or how we can help you..."
                    className="min-h-[120px]"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-pink-600 hover:bg-pink-700 text-white">
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>

            {/* Quick Contact Options */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <Button variant="outline" className="p-6 h-auto border-pink-200 hover:bg-pink-50">
                <div className="text-center">
                  <Phone className="h-6 w-6 text-pink-600 mx-auto mb-2" />
                  <div className="text-sm">Call Now</div>
                  <div className="text-xs text-muted-foreground">Quick response</div>
                </div>
              </Button>
              <Button variant="outline" className="p-6 h-auto border-blue-200 hover:bg-blue-50">
                <div className="text-center">
                  <Mail className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-sm">Email Us</div>
                  <div className="text-xs text-muted-foreground">Detailed inquiries</div>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}