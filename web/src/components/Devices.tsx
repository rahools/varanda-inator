import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Smartphone, ScanLine } from 'lucide-react';

interface DevicesProps {
  onScanDevices: () => void;
}

export function Devices({ onScanDevices }: DevicesProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="text-3xl font-bold tracking-tight">Trusted Devices</h2>
        <p className="text-lg text-muted-foreground">
          Manage BLE devices that are trusted for presence detection
        </p>
      </div>

      <div className="grid gap-8">
        <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-4">
            <div className="space-y-1">
              <CardTitle className="text-xl flex items-center gap-2">
                <span className="text-2xl">🔍</span> Device Management
              </CardTitle>
              <CardDescription className="text-base">
                Scan for and manage trusted Bluetooth Low Energy devices
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl">
              <div className="space-y-1">
                <h3 className="text-xl font-semibold">Scan for BLE Devices</h3>
                <p className="text-muted-foreground text-base">
                  Discover nearby Bluetooth devices to add to your trusted list
                </p>
              </div>
              <Button 
                onClick={onScanDevices}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              >
                <ScanLine className="mr-2 h-5 w-5" />
                Scan Devices
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-4">
            <div className="space-y-1">
              <CardTitle className="text-xl flex items-center gap-2">
                <span className="text-2xl">📱</span> Trusted Devices
              </CardTitle>
              <CardDescription className="text-base">
                Devices currently configured for presence detection
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-16 px-8 text-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-xl">
              <div className="p-4 bg-white dark:bg-slate-800 rounded-full shadow-lg mb-6">
                <Smartphone className="h-16 w-16 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">No devices configured</h3>
              <p className="text-muted-foreground text-lg mb-8 max-w-md">
                Start by scanning for nearby Bluetooth devices to add to your trusted device list for enhanced presence detection.
              </p>
              <Button 
                variant="outline" 
                onClick={onScanDevices}
                className="border-2 border-dashed hover:bg-slate-50 dark:hover:bg-slate-800 text-base px-8 py-4 rounded-xl transition-all duration-300"
              >
                <ScanLine className="mr-2 h-5 w-5" />
                Start Scanning
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}