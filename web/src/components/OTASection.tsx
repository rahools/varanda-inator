import { useState } from 'preact/hooks';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText, Smartphone, Webhook } from 'lucide-react';

interface OTASectionProps {
  onFirmwareUpload: (file: File) => void;
  onSPIFFSUpload: (file: File) => void;
}

export function OTASection({ onFirmwareUpload, onSPIFFSUpload }: OTASectionProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<'firmware' | 'spiffs'>('firmware');

  const handleFileUpload = async (file: File, type: 'firmware' | 'spiffs') => {
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);

      const response = await fetch('/api/ota', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        alert(`${type === 'firmware' ? 'Firmware' : 'SPIFFS'} upload successful! Device will restart.`);
      } else {
        throw new Error('Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleFileSelect = (e: Event, type: 'firmware' | 'spiffs') => {
    const target = e.target as HTMLInputElement;
    const file = target.files?.[0];
    if (file) {
      if (type === 'firmware') {
        onFirmwareUpload(file);
      } else {
        onSPIFFSUpload(file);
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="text-3xl font-bold tracking-tight">Over-the-Air Updates</h2>
        <p className="text-lg text-muted-foreground">
          Keep your patio sensor up-to-date with the latest features and improvements
        </p>
      </div>

      <Tabs defaultValue="firmware" className="w-full">
        <TabsList className="max-w-md mx-auto bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-xl p-1 shadow-sm">
          <TabsTrigger 
            value="firmware" 
            className="flex items-center gap-2 text-base py-3"
          >
            <Smartphone className="h-5 w-5" />
            Firmware
          </TabsTrigger>
          <TabsTrigger 
            value="spiffs" 
            className="flex items-center gap-2 text-base py-3"
          >
            <Webhook className="h-5 w-5" />
            Web Files
          </TabsTrigger>
        </TabsList>

        <TabsContent value="firmware" className="mt-6">
          <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="space-y-1">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Smartphone className="h-6 w-6" />
                  Firmware Update
                </CardTitle>
                <CardDescription className="text-base">
                  Upload a new firmware binary to update the device core functionality
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                <div className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border-2 border-dashed border-blue-300 dark:border-blue-600 transition-all duration-300 hover:border-blue-400 dark:hover:border-blue-500">
                  <input
                    type="file"
                    id="firmware-upload"
                    accept=".bin"
                    class="hidden"
                    onChange={(e) => handleFileSelect(e, 'firmware')}
                  />
                  <label
                    htmlFor="firmware-upload"
                    class="cursor-pointer flex flex-col items-center text-center"
                  >
                    <div class="p-4 bg-white dark:bg-slate-800 rounded-full shadow-lg mb-4">
                      <Upload className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span class="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Click to select firmware file
                    </span>
                    <span class="text-sm text-muted-foreground">
                      Drop your .bin file here or click to browse
                    </span>
                  </label>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium">Supported:</span> .bin firmware files only
                  </p>
                </div>
              </div>

              {isUploading && (
                <div className="space-y-4">
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-300 ease-out"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <p className="text-center text-base font-medium">Uploading... {uploadProgress}%</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="spiffs" className="mt-6">
          <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="space-y-1">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Webhook className="h-6 w-6" />
                  Web Files Update
                </CardTitle>
                <CardDescription className="text-base">
                  Upload new web interface files to refresh the user interface
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                <div className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border-2 border-dashed border-green-300 dark:border-green-600 transition-all duration-300 hover:border-green-400 dark:hover:border-green-500">
                  <input
                    type="file"
                    id="spiffs-upload"
                    accept=".bin"
                    class="hidden"
                    onChange={(e) => handleFileSelect(e, 'spiffs')}
                  />
                  <label
                    htmlFor="spiffs-upload"
                    class="cursor-pointer flex flex-col items-center text-center"
                  >
                    <div class="p-4 bg-white dark:bg-slate-800 rounded-full shadow-lg mb-4">
                      <Upload className="h-8 w-8 text-green-600 dark:text-green-400" />
                    </div>
                    <span class="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Click to select web files
                    </span>
                    <span class="text-sm text-muted-foreground">
                      Drop your .bin file here or click to browse
                    </span>
                  </label>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium">Supported:</span> .bin SPIFFS files only
                  </p>
                </div>
              </div>

              {isUploading && (
                <div className="space-y-4">
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-full transition-all duration-300 ease-out"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <p className="text-center text-base font-medium">Uploading... {uploadProgress}%</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}