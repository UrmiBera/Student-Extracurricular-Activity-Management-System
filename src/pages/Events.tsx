import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Events = () => {
  const events = [
    {
      id: 1,
      title: "Annual Science Fair",
      description: "Showcase innovative projects from students across all departments. Prizes for best presentations!",
      date: "2025-10-10",
      time: "9:00 AM - 4:00 PM",
      location: "Main Auditorium & Exhibition Hall",
      category: "Academic",
      capacity: 200,
      registered: 156,
      status: "Open",
    },
    {
      id: 2,
      title: "IOT tech Workshop",
      description: "Hands-on workshop exploring the latest in IoT technology and applications.",
      date: "2025-10-11",
      time: "8:00 AM - 6:00 PM",
      location: "New Seminar Hall",
      category: "Tech",
      capacity: 300,
      registered: 289,
      status: "Almost Full",
    },
    {
      id: 3,
      title: "Cultural Arts Festival",
      description: "Celebrate diversity through music, dance, art, and food from different cultures.",
      date: "2025-10-11",
      time: "2:00 PM - 8:00 PM",
      location: "SAC Hall",
      category: "Cultural",
      capacity: 500,
      registered: 312,
      status: "Open",
    },
    {
      id: 4,
      title: "Tech Innovation Hackathon",
      description: "24-hour coding challenge to develop solutions for real-world problems. Mentorship provided!",
      date: "2025-10-11",
      time: "Friday 6:00 PM - Sunday 6:00 PM",
      location: "Research and Development Block 6th Floor",
      category: "Technology",
      capacity: 100,
      registered: 100,
      status: "Full",
    },
    {
      id: 5,
      title: "Community Service Day",
      description: "Join fellow students in giving back to the community through various volunteer activities.",
      date: "2025-10-10",
      time: "9:00 AM - 3:00 PM",
      location: "Various Community Sites",
      category: "Service",
      capacity: 150,
      registered: 98,
      status: "Open",
    },
    {
      id: 6,
      title: "Career Fair",
      description: "Network with employers, learn about internships, and explore career opportunities.",
      date: "2025-10-10",
      time: "10:00 AM - 4:00 PM",
      location: "Student Center",
      category: "Professional",
      capacity: 400,
      registered: 201,
      status: "Open",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-secondary text-secondary-foreground";
      case "Almost Full":
        return "bg-primary text-primary-foreground";
      case "Full":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Upcoming Events
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't miss out on these exciting events! Register early to secure your spot and be part of something amazing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {events.map((event, index) => (
            <Card key={event.id} className="shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105" style={{animationDelay: `${index * 0.1}s`}}>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-lg font-semibold">{event.title}</CardTitle>
                  <Badge className={getStatusColor(event.status)}>
                    {event.status}
                  </Badge>
                </div>
                <CardDescription>{event.description}</CardDescription>
                <Badge variant="outline" className="w-fit">{event.category}</Badge>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-2" />
                  {formatDate(event.date)}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />
                  {event.time}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2" />
                  {event.location}
                </div>
                <div className="flex items-center text-sm">
                  <Users className="h-4 w-4 mr-2" />
                  <span className={event.registered >= event.capacity * 0.9 ? "text-destructive font-medium" : "text-muted-foreground"}>
                    {event.registered}/{event.capacity} registered
                  </span>
                </div>
              </CardContent>
              
              <CardFooter>
                <Link to={`/register?event=${event.id}`} className="w-full">
                  <Button 
                    variant={event.status === "Open" ? "student" : event.status === "Almost Full" ? "default" : "outline"} 
                    size="lg" 
                    className="w-full"
                    disabled={event.status === "Full"}
                  >
                    {event.status === "Full" ? "Event Full" : "Register Now"}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/student-portal">
            <Button variant="hero" size="xl">
              View My Registrations
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Events;