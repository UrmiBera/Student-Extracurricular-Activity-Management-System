import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { UserPlus, Mail, Phone, Calendar, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Join Activities & Events
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Register for extracurricular activities and upcoming events. Start your journey of growth and connection today!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Registration Form */}
          <Card className="shadow-card hover:shadow-elegant transition-all duration-300 animate-slide-up">
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserPlus className="h-5 w-5 mr-2 text-primary" />
                Registration Form
              </CardTitle>
              <CardDescription>
                Fill out your information to register for activities and events
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="Enter your first name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Enter your last name" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="your.email@school.edu" className="pl-10" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="phone" type="tel" placeholder="(555) 123-4567" className="pl-10" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID</Label>
                <Input id="studentId" placeholder="SID123456" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="year">Academic Year</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="freshman">Freshman</SelectItem>
                    <SelectItem value="sophomore">Sophomore</SelectItem>
                    <SelectItem value="junior">Junior</SelectItem>
                    <SelectItem value="senior">Senior</SelectItem>
                    <SelectItem value="graduate">Graduate Student</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="major">Major/Field of Study</Label>
                <Input id="major" placeholder="e.g., Computer Science, Biology" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="interests">Areas of Interest</Label>
                <Textarea 
                  id="interests" 
                  placeholder="Tell us about your interests and what activities you'd like to join..."
                  className="min-h-[100px]"
                />
              </div>

              <div className="space-y-4">
                <Label className="text-base font-medium">Registration Type</Label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="activities" />
                    <Label htmlFor="activities" className="text-sm">
                      Register for extracurricular activities
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="events" />
                    <Label htmlFor="events" className="text-sm">
                      Register for upcoming events
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="notifications" />
                    <Label htmlFor="notifications" className="text-sm">
                      Receive email notifications about new activities and events
                    </Label>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button variant="hero" size="lg" className="w-full">
                  Complete Registration
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Information Panel */}
          <div className="space-y-6 animate-slide-up" style={{animationDelay: "0.2s"}}>
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2 text-primary" />
                  What's Included
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium">Access to All Activities</h4>
                    <p className="text-sm text-muted-foreground">Join any of our 25+ extracurricular activities</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium">Event Participation</h4>
                    <p className="text-sm text-muted-foreground">Attend exclusive events and competitions</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium">Personal Dashboard</h4>
                    <p className="text-sm text-muted-foreground">Track your participation and achievements</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium">Networking Opportunities</h4>
                    <p className="text-sm text-muted-foreground">Connect with like-minded students</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-primary" />
                  Important Dates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm">Registration Deadline</span>
                  <span className="font-medium text-destructive">March 30, 2024</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm">Orientation Week</span>
                  <span className="font-medium">April 1-5, 2024</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm">Activities Begin</span>
                  <span className="font-medium">April 8, 2024</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm">First Event</span>
                  <span className="font-medium">April 12, 2024</span>
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-4">
                Already registered?
              </p>
              <Link to="/student-portal">
                <Button variant="outline" size="lg">
                  Access Your Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Register;