import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf, Droplets, Users, Recycle, TrendingUp, Globe } from 'lucide-react';

export default function ImpactMetricsPage() {
  const impactStats = [
    { icon: Recycle, label: 'Agricultural Waste Processed', value: '2,400 tons', change: '+34%' },
    { icon: Users, label: 'Farmers Supported', value: '1,200+', change: '+28%' },
    { icon: Droplets, label: 'Water Saved', value: '45M liters', change: '+52%' },
    { icon: Globe, label: 'Carbon Offset', value: '890 tCO2e', change: '+41%' },
  ];

  const sdgAlignment = [
    { goal: 'SDG 2', title: 'Zero Hunger', description: 'Reducing post-harvest losses' },
    { goal: 'SDG 8', title: 'Decent Work', description: 'Creating rural employment' },
    { goal: 'SDG 12', title: 'Responsible Consumption', description: 'Circular economy practices' },
    { goal: 'SDG 13', title: 'Climate Action', description: 'Carbon-negative operations' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold">Impact Metrics</h1>
          <p className="text-muted-foreground mt-1">
            Environmental and social impact data
          </p>
        </div>
        <Badge className="gap-1 bg-success">
          <Leaf className="h-3 w-3" />
          B Corp Certified
        </Badge>
      </div>

      {/* Impact Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {impactStats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs flex items-center gap-1 mt-1 text-success">
                <TrendingUp className="h-3 w-3" />
                {stat.change} YoY
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Environmental Impact */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-success" />
            Environmental Impact Summary
          </CardTitle>
          <CardDescription>
            Key environmental outcomes from operations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-lg bg-success/10 border border-success/20">
              <h4 className="font-semibold mb-2">Waste Reduction</h4>
              <p className="text-sm text-muted-foreground">
                Converting 30%+ post-harvest losses into premium ingredients, 
                preventing organic waste from entering landfills.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-info/10 border border-info/20">
              <h4 className="font-semibold mb-2">Water Conservation</h4>
              <p className="text-sm text-muted-foreground">
                Freeze-drying process uses 90% less water than traditional 
                preservation methods.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-accent/20 border border-accent/30">
              <h4 className="font-semibold mb-2">Soil Health</h4>
              <p className="text-sm text-muted-foreground">
                Biochar byproducts returned to farms, enhancing carbon 
                sequestration and soil fertility.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SDG Alignment */}
      <Card>
        <CardHeader>
          <CardTitle>UN Sustainable Development Goals Alignment</CardTitle>
          <CardDescription>
            Our operations contribute to the following SDGs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {sdgAlignment.map((sdg) => (
              <div
                key={sdg.goal}
                className="p-4 rounded-lg border hover:shadow-md transition-shadow"
              >
                <Badge variant="outline" className="mb-2">{sdg.goal}</Badge>
                <h4 className="font-semibold">{sdg.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{sdg.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
