import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface Config {
  wifi_ssid: string;
  wifi_password: string;
  mqtt_server: string;
  mqtt_port: number;
  mqtt_user: string;
  mqtt_password: string;
  mqtt_radar_topic: string;
  mqtt_button_topic: string;
  radar_range: number;
}

interface ConfigSettingsProps {
  config: Config;
  onConfigChange: (config: Config) => void;
  onSave: () => void;
}

export function ConfigSettings({ config, onConfigChange, onSave }: ConfigSettingsProps) {
  const handleChange = (field: keyof Config, value: string | number) => {
    onConfigChange({ ...config, [field]: value });
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-lg text-muted-foreground">
          Configure your Varanda-inator's network and system parameters
        </p>
      </div>

      <div className="grid gap-8">
        <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-4">
            <div className="space-y-1">
              <CardTitle className="text-xl flex items-center gap-2">
                <span className="text-2xl">📶</span> WiFi Configuration
              </CardTitle>
              <CardDescription className="text-base">
                Connect your device to your wireless network
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <Label htmlFor="wifi-ssid" className="text-base font-medium">Network Name (SSID)</Label>
                <Input
                  id="wifi-ssid"
                  type="text"
                  value={config.wifi_ssid}
                  onChange={(e) => handleChange('wifi_ssid', (e.target as HTMLInputElement).value)}
                  placeholder="Your WiFi network name"
                  className="text-base py-3"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="wifi-password" className="text-base font-medium">Password</Label>
                <Input
                  id="wifi-password"
                  type="password"
                  value={config.wifi_password}
                  onChange={(e) => handleChange('wifi_password', (e.target as HTMLInputElement).value)}
                  placeholder="WiFi password"
                  className="text-base py-3"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-4">
            <div className="space-y-1">
              <CardTitle className="text-xl flex items-center gap-2">
                <span className="text-2xl">🔌</span> MQTT Configuration
              </CardTitle>
              <CardDescription className="text-base">
                Configure connection to your MQTT broker
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <Label htmlFor="mqtt-server" className="text-base font-medium">Server Address</Label>
                <Input
                  id="mqtt-server"
                  type="text"
                  value={config.mqtt_server}
                  onChange={(e) => handleChange('mqtt_server', (e.target as HTMLInputElement).value)}
                  placeholder="mqtt.example.com"
                  className="text-base py-3"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="mqtt-port" className="text-base font-medium">Port</Label>
                <Input
                  id="mqtt-port"
                  type="number"
                  value={config.mqtt_port}
                  onChange={(e) => handleChange('mqtt_port', parseInt((e.target as HTMLInputElement).value) || 1883)}
                  placeholder="1883"
                  className="text-base py-3"
                />
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <Label htmlFor="mqtt-user" className="text-base font-medium">Username</Label>
                <Input
                  id="mqtt-user"
                  type="text"
                  value={config.mqtt_user}
                  onChange={(e) => handleChange('mqtt_user', (e.target as HTMLInputElement).value)}
                  placeholder="MQTT username"
                  className="text-base py-3"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="mqtt-password" className="text-base font-medium">Password</Label>
                <Input
                  id="mqtt-password"
                  type="password"
                  value={config.mqtt_password}
                  onChange={(e) => handleChange('mqtt_password', (e.target as HTMLInputElement).value)}
                  placeholder="MQTT password"
                  className="text-base py-3"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="space-y-1">
                <CardTitle className="text-xl flex items-center gap-2">
                  <span className="text-2xl">📡</span> MQTT Topics
                </CardTitle>
                <CardDescription className="text-base">
                  Configure the MQTT topics for publishing sensor data
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="radar-topic" className="text-base font-medium">Radar Topic</Label>
                <Input
                  id="radar-topic"
                  type="text"
                  value={config.mqtt_radar_topic}
                  onChange={(e) => handleChange('mqtt_radar_topic', (e.target as HTMLInputElement).value)}
                  placeholder="patio/presence"
                  className="text-base py-3"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="button-topic" className="text-base font-medium">Button Topic</Label>
                <Input
                  id="button-topic"
                  type="text"
                  value={config.mqtt_button_topic}
                  onChange={(e) => handleChange('mqtt_button_topic', (e.target as HTMLInputElement).value)}
                  placeholder="patio/button"
                  className="text-base py-3"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="space-y-1">
                <CardTitle className="text-xl flex items-center gap-2">
                  <span className="text-2xl">📡</span> Radar Settings
                </CardTitle>
                <CardDescription className="text-base">
                  Configure radar sensor detection parameters
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="radar-range" className="text-base font-medium">Detection Range (meters)</Label>
                <Input
                  id="radar-range"
                  type="number"
                  min="1"
                  max="10"
                  value={config.radar_range}
                  onChange={(e) => handleChange('radar_range', parseInt((e.target as HTMLInputElement).value) || 5)}
                  placeholder="5"
                  className="text-base py-3"
                />
                <p className="text-sm text-muted-foreground">
                  Set the detection range from 1 to 10 meters
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-center pt-4">
          <Button 
            onClick={onSave} 
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            💾 Save Configuration
          </Button>
        </div>
      </div>
    </div>
  );
}