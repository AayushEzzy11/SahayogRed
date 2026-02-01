import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const AdminSettings = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Admin Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="email-alerts" className="font-medium">
                Email alerts
              </Label>
              <p className="text-sm text-muted-foreground">
                Receive an email whenever a new blood request is created.
              </p>
            </div>
            <Switch id="email-alerts" defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="critical-only" className="font-medium">
                Only critical requests
              </Label>
              <p className="text-sm text-muted-foreground">
                Limit notifications to high urgency or critical cases.
              </p>
            </div>
            <Switch id="critical-only" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>System</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            These settings are placeholders. Connect them to real preferences or
            Firebase rules when ready.
          </p>
          <Button variant="outline" size="sm">
            Save changes
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSettings;