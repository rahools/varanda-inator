#include <Arduino.h>
#include <WiFi.h>
#include <ESPAsyncWebServer.h>
#include <DNSServer.h>
#include <ArduinoOTA.h>
#include <Preferences.h>
#include <LittleFS.h>
#include <AsyncJson.h>
#include <ArduinoJson.h>
#include <Update.h>
#include <esp_partition.h>

#include "radar.h"
#include "button.h"
#include "ble.h"
#include "mqtt.h"

// Hardware pins
#define RADAR_PIN 1
#define TOUCH_PIN 2
#define VIBRATOR_PIN 3

// Configuration structure
struct Config {
    String wifi_ssid;
    String wifi_password;
    String mqtt_server;
    int mqtt_port = 1883;
    String mqtt_user;
    String mqtt_password;
    String mqtt_radar_topic = "patio/sensor/presence";
    String mqtt_button_topic = "patio/sensor/button";
    int radar_range = 5;
    String trusted_devices[10];
    int trusted_device_count = 0;
};

// Global objects
Config config;
Preferences preferences;
WiFiClient wifiClient;
RadarSensor radar(RADAR_PIN);
TouchButton button(TOUCH_PIN, VIBRATOR_PIN);
BLEManager bleManager;
MQTTManager mqttManager(wifiClient);
AsyncWebServer server(80);
DNSServer dnsServer;

// State variables
bool personDetected = false;
unsigned long lastRadarUpdate = 0;
unsigned long lastButtonPress = 0;

// Function prototypes
void loadConfig();
void saveConfig();
void setupWiFi();
void setupOTA();
void setupWebServer();
void setupDNS();

void setup() {
    Serial.begin(115200);
    
    // Initialize LittleFS
    if(!LittleFS.begin(true)){
        Serial.println("LittleFS Mount Failed");
        return;
    }
    Serial.println("LittleFS mounted successfully");
    
    // Initialize hardware
    radar.begin();
    button.begin();
    bleManager.begin();
    
    // Load configuration
    loadConfig();
    radar.setRange(config.radar_range);
    
    // Initialize network and services
    setupWiFi();
    setupOTA();
    mqttManager.begin(config.mqtt_server.c_str(), config.mqtt_port, 
                     config.mqtt_user.c_str(), config.mqtt_password.c_str());
    setupWebServer();
    setupDNS();
    
    Serial.println("Patio Sensor Started!");
    Serial.println("IP Address: " + WiFi.localIP().toString());
}

void loop() {
    // Handle OTA updates
    ArduinoOTA.handle();
    
    // Handle MQTT
    mqttManager.loop();
    
    // Handle web server
    server.handleClient();
    dnsServer.processNextRequest();
    
    // Handle sensors
    handleRadarData();
    handleButtonPress();
    
    delay(100);
}

void loadConfig() {
    preferences.begin("patio-sensor", false);
    
    config.wifi_ssid = preferences.getString("wifi_ssid", "");
    config.wifi_password = preferences.getString("wifi_password", "");
    config.mqtt_server = preferences.getString("mqtt_server", "192.168.1.100");
    config.mqtt_port = preferences.getInt("mqtt_port", 1883);
    config.mqtt_user = preferences.getString("mqtt_user", "");
    config.mqtt_password = preferences.getString("mqtt_password", "");
    config.mqtt_radar_topic = preferences.getString("mqtt_radar_topic", "patio/sensor/presence");
    config.mqtt_button_topic = preferences.getString("mqtt_button_topic", "patio/sensor/button");
    config.radar_range = preferences.getInt("radar_range", 5);
    
    // Load trusted devices
    config.trusted_device_count = preferences.getInt("trusted_count", 0);
    for (int i = 0; i < config.trusted_device_count; i++) {
        config.trusted_devices[i] = preferences.getString("trusted_" + String(i), "");
    }
    
    preferences.end();
}

void saveConfig() {
    preferences.begin("patio-sensor", false);
    
    preferences.putString("wifi_ssid", config.wifi_ssid);
    preferences.putString("wifi_password", config.wifi_password);
    preferences.putString("mqtt_server", config.mqtt_server);
    preferences.putInt("mqtt_port", config.mqtt_port);
    preferences.putString("mqtt_user", config.mqtt_user);
    preferences.putString("mqtt_password", config.mqtt_password);
    preferences.putString("mqtt_radar_topic", config.mqtt_radar_topic);
    preferences.putString("mqtt_button_topic", config.mqtt_button_topic);
    preferences.putInt("radar_range", config.radar_range);
    
    // Save trusted devices
    preferences.putInt("trusted_count", config.trusted_device_count);
    for (int i = 0; i < config.trusted_device_count; i++) {
        preferences.putString("trusted_" + String(i), config.trusted_devices[i]);
    }
    
    preferences.end();
}

void setupWiFi() {
    if (config.wifi_ssid.length() > 0) {
        WiFi.mode(WIFI_STA);
        WiFi.begin(config.wifi_ssid.c_str(), config.wifi_password.c_str());
        
        Serial.print("Connecting to WiFi");
        int attempts = 0;
        while (WiFi.status() != WL_CONNECTED && attempts < 20) {
            delay(500);
            Serial.print(".");
            attempts++;
        }
        
        if (WiFi.status() == WL_CONNECTED) {
            Serial.println("\nWiFi connected!");
            Serial.print("IP address: ");
            Serial.println(WiFi.localIP());
        } else {
            Serial.println("\nWiFi connection failed, starting captive portal");
            setupCaptivePortal();
        }
    } else {
        Serial.println("No WiFi config found, starting captive portal");
        setupCaptivePortal();
    }
}

void setupCaptivePortal() {
    WiFi.mode(WIFI_AP);
    WiFi.softAP("PatioSensor", "patio123");
    
    IPAddress apIP(192, 168, 4, 1);
    IPAddress netMsk(255, 255, 255, 0);
    WiFi.softAPConfig(apIP, apIP, netMsk);
    
    dnsServer.start(53, "*", apIP);
    
    Serial.println("Captive portal started");
    Serial.println("Connect to WiFi network: PatioSensor");
    Serial.print("IP address: ");
    Serial.println(WiFi.softAPIP());
}

void setupOTA() {
    ArduinoOTA.setHostname("patio-sensor");
    
    ArduinoOTA.onStart([]() {
        String type;
        if (ArduinoOTA.getCommand() == U_FLASH) {
            type = "sketch";
        } else {
            type = "filesystem";
        }
        Serial.println("Start updating " + type);
    });
    
    ArduinoOTA.onEnd([]() {
        Serial.println("\nEnd");
    });
    
    ArduinoOTA.onProgress([](unsigned int progress, unsigned int total) {
        Serial.printf("Progress: %u%%\r", (progress / (total / 100)));
    });
    
    ArduinoOTA.onError([](ota_error_t error) {
        Serial.printf("Error[%u]: ", error);
        if (error == OTA_AUTH_ERROR) Serial.println("Auth Failed");
        else if (error == OTA_BEGIN_ERROR) Serial.println("Begin Failed");
        else if (error == OTA_CONNECT_ERROR) Serial.println("Connect Failed");
        else if (error == OTA_RECEIVE_ERROR) Serial.println("Receive Failed");
        else if (error == OTA_END_ERROR) Serial.println("End Failed");
    });
    
    ArduinoOTA.begin();
}

void setupWebServer() {
    // Serve static files from LittleFS
    server.serveStatic("/", LittleFS, "/web/").setDefaultFile("index.html");
    
    // API endpoints
    server.on("/status", HTTP_GET, [](AsyncWebServerRequest *request) {
        AsyncResponseStream *response = request->beginResponseStream("application/json");
        DynamicJsonDocument doc(1024);
        doc["wifi"] = WiFi.isConnected();
        doc["mqtt"] = mqttManager.isConnected();
        doc["presence"] = personDetected;
        serializeJson(doc, *response);
        request->send(response);
    });
    
    server.on("/api/config", HTTP_GET, [](AsyncWebServerRequest *request) {
        AsyncResponseStream *response = request->beginResponseStream("application/json");
        DynamicJsonDocument doc(1024);
        doc["wifi_ssid"] = config.wifi_ssid;
        doc["wifi_password"] = config.wifi_password;
        doc["mqtt_server"] = config.mqtt_server;
        doc["mqtt_port"] = config.mqtt_port;
        doc["mqtt_user"] = config.mqtt_user;
        doc["mqtt_password"] = config.mqtt_password;
        doc["mqtt_radar_topic"] = config.mqtt_radar_topic;
        doc["mqtt_button_topic"] = config.mqtt_button_topic;
        doc["radar_range"] = config.radar_range;
        serializeJson(doc, *response);
        request->send(response);
    });
    
    server.on("/api/config", HTTP_POST, [](AsyncWebServerRequest *request) {}, NULL, 
        [](AsyncWebServerRequest *request, uint8_t *data, size_t len, size_t index, size_t total) {
            DynamicJsonDocument doc(1024);
            deserializeJson(doc, (const char*)data);
            
            config.wifi_ssid = doc["wifi_ssid"].as<string>();
            config.wifi_password = doc["wifi_password"].as<string>();
            config.mqtt_server = doc["mqtt_server"].as<string>();
            config.mqtt_port = doc["mqtt_port"];
            config.mqtt_user = doc["mqtt_user"].as<string>();
            config.mqtt_password = doc["mqtt_password"].as<string>();
            config.mqtt_radar_topic = doc["mqtt_radar_topic"].as<string>();
            config.mqtt_button_topic = doc["mqtt_button_topic"].as<string>();
            config.radar_range = doc["radar_range"];
            
            saveConfig();
            radar.setRange(config.radar_range);
            
            request->send(200, "application/json", "{\"status\":\"ok\"}");
        }
    );
    
    server.on("/api/scan", HTTP_GET, [](AsyncWebServerRequest *request) {
        AsyncResponseStream *response = request->beginResponseStream("application/json");
        DynamicJsonDocument doc(1024);
        doc["devices"] = JsonArray();
        // TODO: Implement BLE scanning
        serializeJson(doc, *response);
        request->send(response);
    });
    
    server.on("/api/ota", HTTP_POST, [](AsyncWebServerRequest *request) {
        request->send(200, "application/json", "{\"status":"ok"}");
    }, [](AsyncWebServerRequest *request, const String& filename, size_t index, uint8_t *data, size_t len, bool final) {
        static bool isFirmware = true;
        
        if (!index) {
            String type = request->arg("type");
            isFirmware = (type == "firmware");
            
            Serial.printf("Upload Start: %s, %s, %d bytes\n", filename.c_str(), type.c_str(), request->contentLength());
            
            if (isFirmware) {
                if (!Update.begin(request->contentLength())) {
                    Update.printError(Serial);
                    request->send(400, "text/plain", "Firmware update failed to begin");
                    return;
                }
                Update.setMD5(request->arg("md5").c_str());
            } else {
                // LittleFS update
                if (!Update.begin(request->contentLength(), U_SPIFFS)) {
                    Update.printError(Serial);
                    request->send(400, "text/plain", "LittleFS update failed to begin");
                    return;
                }
            }
        }
        
        if (len) {
            if (Update.write(data, len) != len) {
                Update.printError(Serial);
                request->send(400, "text/plain", "Upload write failed");
                return;
            }
        }
        
        if (final) {
            if (Update.end(true)) {
                Serial.printf("Upload Success: %u bytes\n", index + len);
                request->send(200, "application/json", "{\"status":"success","message":"Update complete, restarting..."}");
                delay(1000);
                ESP.restart();
            } else {
                Update.printError(Serial);
                request->send(400, "text/plain", "Update failed");
            }
        }
    });
    
    server.onNotFound([](AsyncWebServerRequest *request) {
        request->send(404, "text/plain", "Not found");
    });
    
    server.begin();
}

void setupDNS() {
    if (WiFi.getMode() == WIFI_AP) {
        dnsServer.start(53, "*", WiFi.softAPIP());
    }
}

void handleRadarData() {
    bool currentDetection = radar.isPersonDetected();
    
    if (currentDetection != personDetected) {
        personDetected = currentDetection;
        
        String payload = "{\"presence\":" + String(personDetected ? "true" : "false") + 
                        ",\"timestamp\":" + String(millis()) + "}";
        
        if (mqttManager.publishJSON(config.mqtt_radar_topic.c_str(), payload, true)) {
            Serial.println("Published: " + payload + " to " + config.mqtt_radar_topic);
        }
    }
}

void handleButtonPress() {
    if (button.isPressed()) {
        Serial.println("Button pressed, starting BLE scan...");
        button.vibrate(100);
        
        bool trustedFound = bleManager.scanForTrustedDevices(
            config.trusted_devices, config.trusted_device_count);
        
        String payload = "{\"action\":\"unlock\",\"trusted_device_found\":" + 
                        String(trustedFound ? "true" : "false") + 
                        ",\"timestamp\":" + String(millis()) + "}";
        
        if (mqttManager.publishJSON(config.mqtt_button_topic.c_str(), payload, false)) {
            Serial.println("Published: " + payload + " to " + config.mqtt_button_topic);
        }
    }
}

