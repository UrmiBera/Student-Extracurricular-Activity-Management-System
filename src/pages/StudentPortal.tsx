import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Award, Bell, BookOpen, Users, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const StudentPortal = () => {
  const studentData = {
    name: "Urmi",
    studentId: "SID12345",
    email: "urmi@gmail.com",
    joinDate: "September 2025",
  };

  const myActivities = [
    {
      name: "KL SAC",
      role: "Member",
      joinDate: "Sep 2025",
      status: "Active",
      nextMeeting: "Wed, October 13 at 4:00 PM",
    },
    {
      name: "Tech Innovation Club",
      role: "Vice President",
      joinDate: "Oct 2025",
      status: "Active",
      nextMeeting: "Fri, October 15 at 3:30 PM",
    },
    {
      name: "Coding Club",
      role: "Member",
      joinDate: "Nov 2025",
      status: "Active",
      nextMeeting: "Thu, October 14 at 4:30 PM",
    },
  ];

  const upcomingEvents = [
    {
      name: "Annual Science Fair",
      date: "Mar 15, 2024",
      status: "Registered",
      role: "Participant",
    },
    {
      name: "Tech Innovation Hackathon",
      date: "Mar 22, 2024",
      status: "Registered",
      role: "Volunteer",
    },
    {
      name: "Cultural Fest",
      date: "Apr 5, 2024",
      status: "Not Registered",
      role: "-",
    },
  ];

  const achievements = [
    {
      title: "Active Participant",
      description: "Joined 3+ activities this semester",
      date: "Feb 2024",
      icon: Users,
    },
    {
      title: "Leadership Excellence",
      description: "Elected as Vice President of Debate Society",
      date: "Jan 2024",
      icon: Award,
    },
    {
      title: "Community Builder",
      description: "Helped organize 2 successful events",
      date: "Dec 2023",
      icon: TrendingUp,
    },
  ];

  const notifications = [
    {
      message: "Photography Club meeting moved to Friday 4:30 PM",
      time: "2 hours ago",
      type: "update",
    },
    {
      message: "Registration opens for Tech Innovation Hackathon",
      time: "1 day ago",
      type: "announcement",
    },
    {
      message: "Your Science Fair project submission was approved",
      time: "2 days ago",
      type: "success",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Welcome back, <span className="bg-gradient-hero bg-clip-text text-transparent">{studentData.name}</span>!
          </h1>
          <p className="text-muted-foreground">Student ID: {studentData.studentId} • Member since {studentData.joinDate}</p>
        </div>

        <Tabs defaultValue="overview" className="animate-slide-up">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activities">My Activities</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="shadow-card hover:shadow-elegant transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BookOpen className="h-5 w-5 mr-2 text-primary" />
                    Quick Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Active Activities:</span>
                      <span className="font-semibold">3</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Upcoming Events:</span>
                      <span className="font-semibold">2</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Achievements:</span>
                      <span className="font-semibold">3</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2 shadow-card hover:shadow-elegant transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2 text-primary" />
                    Recent Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {notifications.map((notif, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-accent/50">
                        <div className="flex-1">
                          <p className="text-sm">{notif.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activities" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myActivities.map((activity, index) => (
                <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {activity.name}
                      <Badge variant="secondary">{activity.role}</Badge>
                    </CardTitle>
                    <CardDescription>
                      Joined: {activity.joinDate}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm">
                        <Calendar className="h-4 w-4 mr-2 text-primary" />
                        {activity.nextMeeting}
                      </div>
                      <Badge className="w-fit">{activity.status}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/activities">
                <Button variant="student" size="lg">
                  Browse More Activities
                </Button>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="events" className="mt-6">
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardContent className="flex items-center justify-between p-6">
                    <div>
                      <h3 className="font-semibold">{event.name}</h3>
                      <p className="text-sm text-muted-foreground">{event.date}</p>
                      {event.role !== "-" && (
                        <Badge variant="outline" className="mt-2">{event.role}</Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge className={event.status === "Registered" ? "bg-secondary" : "bg-muted"}>
                        {event.status}
                      </Badge>
                      {event.status === "Not Registered" && (
                        <Link to="/register">
                          <Button size="sm">Register</Button>
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/events">
                <Button variant="student" size="lg">
                  View All Events
                </Button>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <IconComponent className="h-5 w-5 mr-2 text-primary" />
                        {achievement.title}
                      </CardTitle>
                      <CardDescription>{achievement.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">Earned: {achievement.date}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default StudentPortal;