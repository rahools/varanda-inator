#ifndef MQTT_H
#define MQTT_H

#include <Arduino.h>
#include <WiFiClient.h>
#include <PubSubClient.h>

class MQTTManager {
public:
    MQTTManager(WiFiClient& wifiClient);
    void begin(const char* server, int port, const char* username, const char* password);
    void loop();
    bool isConnected();
    bool publish(const char* topic, const char* payload, bool retained = false);
    bool publishJSON(const char* topic, const String& jsonString, bool retained = false);
    
private:
    PubSubClient _client;
    unsigned long _lastReconnectAttempt;
    const char* _server;
    int _port;
    const char* _username;
    const char* _password;
    
    bool reconnect();
    static void callback(char* topic, byte* payload, unsigned int length);
};

#endif