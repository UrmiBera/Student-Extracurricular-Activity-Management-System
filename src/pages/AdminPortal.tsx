import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Calendar, 
  BookOpen, 
  TrendingUp, 
  AlertTriangle,
  Settings,
  Plus,
  Edit,
  Trash2,
  Eye
} from "lucide-react";
import { Link } from "react-router-dom";

const AdminPortal = () => {
  const dashboardStats = [
    {
      title: "Total Students",
      value: "1,247",
      change: "+12%",
      icon: Users,
      trend: "up",
    },
    {
      title: "Active Activities",
      value: "28",
      change: "+3",
      icon: BookOpen,
      trend: "up",
    },
    {
      title: "Upcoming Events",
      value: "6",
      change: "2 this week",
      icon: Calendar,
      trend: "neutral",
    },
    {
      title: "Participation Rate",
      value: "87%",
      change: "+5%",
      icon: TrendingUp,
      trend: "up",
    },
  ];

  const recentActivities = [
    {
      action: "New registration",
      details: "Sarah Chen joined Photography Club",
      time: "5 minutes ago",
      type: "registration",
    },
    {
      action: "Event created",
      details: "Career Fair 2024 scheduled for May 10",
      time: "2 hours ago",
      type: "event",
    },
    {
      action: "Activity updated",
      details: "Basketball Team practice time changed",
      time: "4 hours ago",
      type: "update",
    },
    {
      action: "Student withdrawal",
      details: "Mike Johnson left Debate Society",
      time: "1 day ago",
      type: "withdrawal",
    },
  ];

  const managementItems = [
    {
      title: "Manage Activities",
      description: "Add, edit, or remove extracurricular activities",
      icon: BookOpen,
      action: "Manage",
      link: "/admin/activities",
    },
    {
      title: "Event Management",
      description: "Create and manage upcoming events",
      icon: Calendar,
      action: "Manage",
      link: "/admin/events",
    },
    {
      title: "Student Records",
      description: "View and manage student participation",
      icon: Users,
      action: "View",
      link: "/admin/students",
    },
    {
      title: "Reports & Analytics",
      description: "Generate participation and engagement reports",
      icon: TrendingUp,
      action: "Generate",
      link: "/admin/reports",
    },
  ];

  const pendingApprovals = [
    {
      type: "Activity Registration",
      student: "Emma Wilson",
      activity: "Drama Society",
      date: "Mar 12, 2024",
      status: "pending",
    },
    {
      type: "Event Proposal",
      student: "Tech Club Committee",
      activity: "AI Workshop Series",
      date: "Mar 11, 2024",
      status: "pending",
    },
    {
      type: "Activity Leadership",
      student: "David Park",
      activity: "Environmental Action Group",
      date: "Mar 10, 2024",
      status: "pending",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="bg-gradient-hero bg-clip-text text-transparent">Admin Portal</span>
          </h1>
          <p className="text-muted-foreground">Manage student activities, events, and participation</p>
        </div>

        <Tabs defaultValue="dashboard" className="animate-slide-up">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="management">Management</TabsTrigger>
            <TabsTrigger value="approvals">Approvals</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {dashboardStats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      <IconComponent className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className={`text-xs ${stat.trend === 'up' ? 'text-secondary' : 'text-muted-foreground'}`}>
                        {stat.change} from last month
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates and changes in the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-accent/50">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.details}</p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="management" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {managementItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <IconComponent className="h-5 w-5 mr-2 text-primary" />
                        {item.title}
                      </CardTitle>
                      <CardDescription>{item.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Link to={item.link}>
                        <Button variant="admin" className="w-full">
                          {item.action}
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="mt-8 flex justify-center space-x-4">
              <Button variant="hero" size="lg">
                <Plus className="h-4 w-4 mr-2" />
                Create New Activity
              </Button>
              <Button variant="secondary" size="lg">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Event
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="approvals" className="mt-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-primary" />
                  Pending Approvals
                </CardTitle>
                <CardDescription>Review and approve student requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingApprovals.map((approval, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-semibold">{approval.type}</h4>
                        <p className="text-sm text-muted-foreground">{approval.student} - {approval.activity}</p>
                        <p className="text-xs text-muted-foreground">{approval.date}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="secondary">
                          Approve
                        </Button>
                        <Button size="sm" variant="outline">
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="shadow-card hover:shadow-elegant transition-all duration-300">
                <CardHeader>
                  <CardTitle>Participation Reports</CardTitle>
                  <CardDescription>Generate detailed participation analytics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start">
                    Monthly Participation Summary
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Activity Engagement Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Student Activity History
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-card hover:shadow-elegant transition-all duration-300">
                <CardHeader>
                  <CardTitle>Event Analytics</CardTitle>
                  <CardDescription>Track event success and attendance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start">
                    Event Attendance Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Registration Analytics
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Event Feedback Summary
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 text-center">
              <Button variant="admin" size="lg">
                <TrendingUp className="h-4 w-4 mr-2" />
                Generate Custom Report
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminPortal;