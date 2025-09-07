#include "mqtt.h"

MQTTManager::MQTTManager(WiFiClient& wifiClient) 
    : _client(wifiClient), _lastReconnectAttempt(0), 
      _server(nullptr), _port(1883), _username(nullptr), _password(nullptr) {}

void MQTTManager::begin(const char* server, int port, const char* username, const char* password) {
    _server = server;
    _port = port;
    _username = username;
    _password = password;
    
    _client.setServer(server, port);
    _client.setCallback(callback);
}

void MQTTManager::loop() {
    if (!_client.connected()) {
        if (millis() - _lastReconnectAttempt > 5000) {
            _lastReconnectAttempt = millis();
            if (reconnect()) {
                _lastReconnectAttempt = 0;
            }
        }
    } else {
        _client.loop();
    }
}

bool MQTTManager::isConnected() {
    return _client.connected();
}

bool MQTTManager::publish(const char* topic, const char* payload, bool retained) {
    if (isConnected()) {
        return _client.publish(topic, payload, retained);
    }
    return false;
}

bool MQTTManager::publishJSON(const char* topic, const String& jsonString, bool retained) {
    return publish(topic, jsonString.c_str(), retained);
}

bool MQTTManager::reconnect() {
    if (!WiFi.isConnected()) {
        return false;
    }
    
    Serial.print("Attempting MQTT connection...");
    String clientId = "Varanda-inator-" + String(random(0xffff), HEX);
    
    bool connected = false;
    if (_username && strlen(_username) > 0) {
        connected = _client.connect(clientId.c_str(), _username, _password);
    } else {
        connected = _client.connect(clientId.c_str());
    }
    
    if (connected) {
        Serial.println("connected");
    } else {
        Serial.print("failed, rc=");
        Serial.println(_client.state());
    }
    
    return connected;
}

void MQTTManager::callback(char* topic, byte* payload, unsigned int length) {
    // Handle incoming MQTT messages
    payload[length] = '\0';
    String message = String((char*)payload);
    
    Serial.print("Message arrived on topic: ");
    Serial.print(topic);
    Serial.print(". Message: ");
    Serial.println(message);
}