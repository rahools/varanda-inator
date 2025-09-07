import { useState, useEffect } from 'preact/hooks';
import { OTASection } from './components/OTASection';
import { Dashboard } from './components/Dashboard';
import { ConfigSettings } from './components/ConfigSettings';
import { Devices } from './components/Devices';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Status {
  wifi: boolean;
  mqtt: boolean;
  presence: boolean;
}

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

export function App() {
  const [status, setStatus] = useState<Status>({ wifi: false, mqtt: false, presence: false });
  const [config, setConfig] = useState<Config>({
    wifi_ssid: '',
    wifi_password: '',
    mqtt_server: '',
    mqtt_port: 1883,
    mqtt_user: '',
    mqtt_password: '',
    mqtt_radar_topic: 'patio/sensor/presence',
    mqtt_button_topic: 'patio/sensor/button',
    radar_range: 5
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStatus();
    loadConfig();
  }, []);

  const loadStatus = async () => {
    try {
      const response = await fetch('/status');
      const data = await response.json();
      setStatus(data);
    } catch (error) {
      console.error('Failed to load status:', error);
    }
    setLoading(false);
  };

  const loadConfig = async () => {
    try {
      const response = await fetch('/api/config');
      const data = await response.json();
      setConfig(data);
    } catch (error) {
      console.error('Failed to load config:', error);
    }
  };

  const handleSaveConfig = async () => {
    try {
      const response = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      
      if (response.ok) {
        alert('Configuration saved successfully!');
      } else {
        alert('Failed to save configuration');
      }
    } catch (error) {
      console.error('Failed to save config:', error);
    }
  };

  const handleScanDevices = async () => {
    try {
      const response = await fetch('/api/scan');
      const data = await response.json();
      alert(`Found ${data.devices.length} devices`);
    } catch (error) {
      console.error('Failed to scan devices:', error);
    }
  };

  const handleFirmwareUpload = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'firmware');

    try {
      const response = await fetch('/api/ota', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        alert('Firmware upload successful! Device will restart.');
      } else {
        const error = await response.text();
        alert(`Firmware upload failed: ${error}`);
      }
    } catch (error) {
      console.error('Firmware upload error:', error);
      alert('Firmware upload failed. Please try again.');
    }
  };

  const handleSPIFFSUpload = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'spiffs');

    try {
      const response = await fetch('/api/ota', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        alert('Web files upload successful! Device will restart.');
      } else {
        const error = await response.text();
        alert(`Web files upload failed: ${error}`);
      }
    } catch (error) {
      console.error('SPIFFS upload error:', error);
      alert('Web files upload failed. Please try again.');
    }
  };

  const refreshStatus = () => {
    setLoading(true);
    loadStatus();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="mb-8 space-y-2">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            🌅 Patio Sensor
          </h1>
          <p className="text-lg text-muted-foreground">Smart presence detection system</p>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-xl p-1 shadow-lg">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="config">Settings</TabsTrigger>
            <TabsTrigger value="devices">Devices</TabsTrigger>
            <TabsTrigger value="ota">OTA Updates</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard status={status} onRefresh={refreshStatus} />
          </TabsContent>

          <TabsContent value="config">
            <ConfigSettings 
              config={config} 
              onConfigChange={setConfig} 
              onSave={handleSaveConfig} 
            />
          </TabsContent>

          <TabsContent value="devices">
            <Devices onScanDevices={handleScanDevices} />
          </TabsContent>

          <TabsContent value="ota">
            <OTASection 
              onFirmwareUpload={handleFirmwareUpload}
              onSPIFFSUpload={handleSPIFFSUpload}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
