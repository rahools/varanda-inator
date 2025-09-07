import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wifi, WifiOff, Server, ServerOff, User, Users } from 'lucide-react';

interface Status {
  wifi: boolean;
  mqtt: boolean;
  presence: boolean;
}

interface DashboardProps {
  status: Status;
  onRefresh: () => void;
}

export function Dashboard({ status, onRefresh }: DashboardProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-lg text-muted-foreground">
          Real-time monitoring of your patio sensor system
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-3">
        <Card className="border-2 hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">WiFi Status</CardTitle>
              <div className={`p-2 rounded-full ${status.wifi ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                {status.wifi ? (
                  <Wifi className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <WifiOff className="h-5 w-5 text-red-600 dark:text-red-400" />
                )}
              </div>
            </div>
            <CardDescription className="text-sm">Network connectivity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className={`text-3xl font-bold ${status.wifi ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {status.wifi ? 'Connected' : 'Disconnected'}
              </div>
              <p className="text-sm text-muted-foreground">
                {status.wifi ? 'Connected to WiFi' : 'Not connected to WiFi'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">MQTT Status</CardTitle>
              <div className={`p-2 rounded-full ${status.mqtt ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                {status.mqtt ? (
                  <Server className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <ServerOff className="h-5 w-5 text-red-600 dark:text-red-400" />
                )}
              </div>
            </div>
            <CardDescription className="text-sm">Message broker connection</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className={`text-3xl font-bold ${status.mqtt ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {status.mqtt ? 'Connected' : 'Disconnected'}
              </div>
              <p className="text-sm text-muted-foreground">
                {status.mqtt ? 'Broker is reachable' : 'Cannot reach broker'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Presence Detection</CardTitle>
              <div className={`p-2 rounded-full ${status.presence ? 'bg-yellow-100 dark:bg-yellow-900/30' : 'bg-blue-100 dark:bg-blue-900/30'}`}>
                {status.presence ? (
                  <Users className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                ) : (
                  <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                )}
              </div>
            </div>
            <CardDescription className="text-sm">Radar sensor status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className={`text-3xl font-bold ${status.presence ? 'text-yellow-600 dark:text-yellow-400' : 'text-blue-600 dark:text-blue-400'}`}>
                {status.presence ? 'Person Detected' : 'Area Clear'}
              </div>
              <p className="text-sm text-muted-foreground">
                {status.presence ? 'Movement detected' : 'No activity'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-2 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-900">
        <CardHeader>
          <CardTitle className="text-xl">System Actions</CardTitle>
          <CardDescription>
            Refresh system status and perform maintenance tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={onRefresh}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
          >
            Refresh Status
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}