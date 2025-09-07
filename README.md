# Patio Sensor

ESP32-C6 based sensor for patio presence detection and electronic lock control.

## Features

- **Presence Detection**: Uses mmWave radar sensor to detect people in the patio
- **Lock Control**: Touch button with BLE device verification for unlocking electronic locks
- **Web Configuration**: Responsive web interface for device setup and monitoring
- **MQTT Integration**: Publishes sensor data and button presses to configurable MQTT topics
- **OTA Updates**: Over-the-air firmware updates when connected to WiFi
- **Captive Portal**: Automatic WiFi configuration portal when no network is configured

## Hardware Requirements

- Seed Xiao ESP32-C6
- HMMD mmWave radar sensor
- Capacitive touch sensor
- Coin vibration motor (haptic feedback)
- AC-DC 5V converter

## Pin Configuration

| Component | Pin |
|-----------|-----|
| Radar Sensor | GPIO1 |
| Touch Sensor | GPIO2 |
| Vibration Motor | GPIO3 |

## Setup

1. **Install PlatformIO**: Ensure PlatformIO is installed in your IDE
2. **Build**: Use `pio run` to build the project
3. **Upload**: Use `pio run --target upload` to flash to ESP32-C6
4. **Monitor**: Use `pio device monitor` to view serial output

## Configuration

### Initial Setup

1. Power on the device
2. Connect to WiFi network "PatioSensor" with password "patio123"
3. Navigate to http://192.168.4.1 to access the configuration portal
4. Configure WiFi settings, MQTT broker, and other preferences

### Web Interface

- **Dashboard**: View real-time status and sensor readings
- **Settings**: Configure WiFi, MQTT, radar range, and manage trusted BLE devices
- **Device Management**: Add/remove trusted BLE devices for lock control

## MQTT Topics

- **Presence Detection**: `patio/sensor/presence` (JSON: `{"presence":true/false,"timestamp":...}`)
- **Button Press**: `patio/sensor/button` (JSON: `{"action":"unlock","trusted_device_found":true/false,"timestamp":...}`)

## JSON Configuration

All settings are stored in ESP32 preferences and can be configured via web interface:

- WiFi credentials
- MQTT broker settings
- Radar detection range (1-10 meters)
- Trusted BLE device addresses
- MQTT topics for publishing

## Building and Flashing

```bash
# Build the project
pio run

# Upload firmware
pio run --target upload

# Monitor serial output
pio device monitor
```

## OTA Updates

When connected to WiFi, the device will be available for OTA updates:
- Hostname: `patio-sensor.local`
- PlatformIO: `pio run --target upload --upload-port patio-sensor.local`

## Troubleshooting

- **WiFi Connection Issues**: Check if credentials are saved and WiFi is in range
- **MQTT Connection**: Verify broker settings and network connectivity
- **BLE Scanning**: Ensure Bluetooth is enabled on the ESP32-C6
- **Radar Detection**: Check sensor wiring and range configuration

## Development

The project is organized into modular components:
- `main.cpp`: Main application logic and web server
- `radar.h/cpp`: Radar sensor interface
- `button.h/cpp`: Touch button and haptic feedback
- `ble.h/cpp`: BLE device scanning and management
- `mqtt.h/cpp`: MQTT client functionality

## License

This project is provided as-is for educational and personal use.