import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Activities = () => {
  const activities = [
    {
      id: 1,
      title: "Cognitive Club",
      description: "Engage in activities that enhance cognitive skills through games, puzzles, and discussions.",
      category: "Academic",
      members: 24,
      meetingTime: "Wednesdays 4:00 PM",
      location: "C405 Classroom",
      status: "Open",
    },
    {
      id: 2,
      title: "Intel Innovation Club",
      description: "Intel Innovation Club is a tech-driven community fostering creativity, collaboration, and cutting-edge innovation in emerging technologies.",
      category: "Technology",
      members: 18,
      meetingTime: "Fridays 3:30 PM",
      location: "R204 classroom",
      status: "Open",
    },
    {
      id: 3,
      title: "Environmental Action Group",
      description: "Make a difference! Join us in campus sustainability and environmental awareness projects.",
      category: "Service",
      members: 31,
      meetingTime: "Tuesdays 5:00 PM",
      location: "Science Building 301",
      status: "Full",
    },
    {
      id: 4,
      title: "Basketball Team",
      description: "Competitive basketball team. Practice sessions and inter-school tournaments.",
      category: "Sports",
      members: 15,
      meetingTime: "Mon/Wed/Fri 6:00 PM",
      location: "Basketball Court",
      status: "Tryouts",
    },
    {
      id: 5,
      title: "Coding Club",
      description: "Learn programming languages, work on projects, and participate in hackathons.",
      category: "Technology",
      members: 42,
      meetingTime: "Thursdays 4:30 PM",
      location: "Computer Lab A",
      status: "Open",
    },
    {
      id: 6,
      title: "Drama Society",
      description: "Express yourself through theater. From acting to stage design, everyone has a role.",
      category: "Arts",
      members: 28,
      meetingTime: "Mondays 3:00 PM",
      location: "Theater Hall",
      status: "Open",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-secondary text-secondary-foreground";
      case "Full":
        return "bg-destructive text-destructive-foreground";
      case "Tryouts":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Extracurricular Activities
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover opportunities to grow, connect, and make lasting memories through our diverse range of student activities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {activities.map((activity, index) => (
            <Card key={activity.id} className="shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105" style={{animationDelay: `${index * 0.1}s`}}>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-lg font-semibold">{activity.title}</CardTitle>
                  <Badge className={getStatusColor(activity.status)}>
                    {activity.status}
                  </Badge>
                </div>
                <CardDescription>{activity.description}</CardDescription>
                <Badge variant="outline" className="w-fit">{activity.category}</Badge>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="h-4 w-4 mr-2" />
                  {activity.members} members
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />
                  {activity.meetingTime}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2" />
                  {activity.location}
                </div>
              </CardContent>
              
              <CardFooter>
                <Link to={`/register?activity=${activity.id}`} className="w-full">
                  <Button 
                    variant={activity.status === "Open" ? "student" : "outline"} 
                    size="lg" 
                    className="w-full"
                    disabled={activity.status === "Full"}
                  >
                    {activity.status === "Open" ? "Join Activity" : 
                     activity.status === "Full" ? "Activity Full" : "Apply for Tryouts"}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/register">
            <Button variant="hero" size="xl">
              Register for Activities
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Activities;