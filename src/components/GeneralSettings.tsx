import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { GeneralSettings as GeneralSettingsType } from "@/types/landing-page";
import { COLOR_SCHEMES } from "@/constants/colors";
import { STYLES, INDUSTRIES, TECH_STACKS } from "@/constants/styles";

interface GeneralSettingsProps {
  settings: GeneralSettingsType;
  onUpdate: (key: keyof GeneralSettingsType, value: string) => void;
}

export function GeneralSettings({ settings, onUpdate }: GeneralSettingsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>General Settings</CardTitle>
        <CardDescription>
          Basic information about your landing page and brand
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="brandName">Brand/Company Name</Label>
            <Input
              id="brandName"
              placeholder="Enter your brand name"
              value={settings.brandName}
              onChange={(e) => onUpdate("brandName", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="industry">Industry</Label>
            <Select
              value={settings.industry}
              onValueChange={(value) => onUpdate("industry", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select your industry" />
              </SelectTrigger>
              <SelectContent>
                {INDUSTRIES.map((industry) => (
                  <SelectItem key={industry} value={industry}>
                    {industry}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="style">Design Style</Label>
            <Select
              value={settings.style}
              onValueChange={(value) => onUpdate("style", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select design style" />
              </SelectTrigger>
              <SelectContent>
                {STYLES.map((style) => (
                  <SelectItem key={style} value={style}>
                    {style}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="colorScheme">Color Scheme</Label>
            <Select
              value={settings.colorScheme}
              onValueChange={(value) => onUpdate("colorScheme", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select color scheme" />
              </SelectTrigger>
              <SelectContent>
                {COLOR_SCHEMES.map((scheme) => (
                  <SelectItem key={scheme} value={scheme}>
                    {scheme}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="techStack">Tech Stack</Label>
          <Select
            value={settings.techStack}
            onValueChange={(value) => onUpdate("techStack", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select your tech stack" />
            </SelectTrigger>
            <SelectContent>
              {TECH_STACKS.map((stack) => (
                <SelectItem key={stack} value={stack}>
                  {stack}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="targetAudience">Target Audience</Label>
          <Input
            id="targetAudience"
            placeholder="e.g., Small business owners, Tech professionals, Students"
            value={settings.targetAudience}
            onChange={(e) => onUpdate("targetAudience", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="primaryCTA">Primary Call-to-Action</Label>
            <Input
              id="primaryCTA"
              placeholder="e.g., Get Started Free, Download Now, Contact Us"
              value={settings.primaryCTA}
              onChange={(e) => onUpdate("primaryCTA", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="secondaryCTA">Secondary CTA (Optional)</Label>
            <Input
              id="secondaryCTA"
              placeholder="e.g., Learn More, Watch Demo, Contact Sales"
              value={settings.secondaryCTA || ""}
              onChange={(e) => onUpdate("secondaryCTA", e.target.value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
