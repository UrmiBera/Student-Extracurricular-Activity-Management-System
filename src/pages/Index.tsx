import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  Users, 
  Calendar, 
  BookOpen, 
  Award,
  ArrowRight,
  CheckCircle,
  Star,
  TrendingUp
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Diverse Activities",
      description: "Choose from 25+ extracurricular activities including clubs, sports, arts, and academic societies."
    },
    {
      icon: Calendar,
      title: "Event Management",
      description: "Stay updated with upcoming events, register easily, and track your participation."
    },
    {
      icon: Users,
      title: "Community Building",
      description: "Connect with like-minded students and build lasting friendships through shared interests."
    },
    {
      icon: Award,
      title: "Achievement Tracking",
      description: "Monitor your progress, earn achievements, and showcase your extracurricular involvement."
    }
  ];

  const stats = [
    { label: "Active Students", value: "1,200+" },
    { label: "Activities", value: "25+" },
    { label: "Annual Events", value: "50+" },
    { label: "Success Rate", value: "95%" }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Photography Club President",
      quote: "EduConnect helped me find my passion for photography and build leadership skills I never knew I had."
    },
    {
      name: "Marcus Johnson",
      role: "Debate Society Member",
      quote: "The platform makes it so easy to stay connected with my activities and discover new opportunities."
    },
    {
      name: "Emily Rodriguez",
      role: "Environmental Action Group",
      quote: "I've made amazing friends and contributed to meaningful causes through the activities here."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4 text-center animate-fade-in">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
            Connect. Grow. Excel.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Your gateway to meaningful extracurricular experiences. Discover activities, join events, and build your future through student engagement.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/register">
              <Button variant="hero" size="xl" className="w-full sm:w-auto">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/activities">
              <Button variant="outline" size="xl" className="w-full sm:w-auto">
                Explore Activities
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 animate-slide-up">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to <span className="bg-gradient-secondary bg-clip-text text-transparent">Succeed</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools and resources you need to make the most of your extracurricular journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portal Access Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Choose Your <span className="bg-gradient-hero bg-clip-text text-transparent">Portal</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Access your personalized dashboard based on your role
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-slide-up">
            <Card className="shadow-elegant hover:shadow-primary transition-all duration-300 hover:scale-105">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Student Portal</CardTitle>
                <CardDescription className="text-base">
                  Manage your activities, register for events, and track your progress
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="space-y-2 mb-6 text-sm">
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Browse and join activities
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Register for events
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Track achievements
                  </li>
                </ul>
                <Link to="/student-portal">
                  <Button variant="student" size="lg" className="w-full">
                    Access Student Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="shadow-elegant hover:shadow-primary transition-all duration-300 hover:scale-105">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Admin Portal</CardTitle>
                <CardDescription className="text-base">
                  Manage activities, events, and student participation
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="space-y-2 mb-6 text-sm">
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Manage activities & events
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Track participation
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Generate reports
                  </li>
                </ul>
                <Link to="/admin">
                  <Button variant="admin" size="lg" className="w-full">
                    Access Admin Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Students Are <span className="bg-gradient-secondary bg-clip-text text-transparent">Saying</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Hear from students who have transformed their college experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300" style={{animationDelay: `${index * 0.1}s`}}>
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your <span className="bg-gradient-hero bg-clip-text text-transparent">Journey</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of students who are already making the most of their college experience through meaningful extracurricular involvement.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button variant="hero" size="xl">
                Register Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/activities">
              <Button variant="secondary" size="xl">
                Browse Activities
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
