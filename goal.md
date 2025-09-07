# About Varanda-inator

Varanda-inator is seed xiao esp32c6 based device that would be mounted in my patio. It's has two main purposes:
1. Detect the presence of people in the patio, publish that to mqtt topic.
2. Act as button to control electronic locks in the patio. (using mqtt)

## Hardware

1. Seed xiao esp32c6
2. HMMD mmWave radar sensor
3. Capacitive touch sensor
4. Coin vibration sensor
5. AC - DC 5v converter

## Goals 

1. Detect the presence of people in the patio, publish that to mqtt topic.

I would like to use the radar sensor to detect the presence of people in the patio. The maximum range should be configurable. If the radar sensor detects a person in the patio, it should publish a message to mqtt topic. After that when the person leaves the patio, it should publish another message to mqtt topic.

2. Act as controller for electronic locks in the patio. 

Using capacitive touch sensor and coin vibration sensor, I would like a haptic button to control electronic locks in the patio. When the touch sensor is pressed, it should scan for BLE devices nearby. If it finds a trusted device, then only it should publish a message to mqtt topic.

3. Web UI for configuration and monitoring.

I would like to have a web UI to configure the device and monitor the device. Configurations that I need in web UI are:
- Set max radar range of radar sensor.
- Scan for BLE devices nearby and add them to trusted devices list.
- Remove a BLE device from trusted devices list.
- Configure MQTT broker details.
- Configure MQTT topic for publishing radar sensor data.
- Configure MQTT topic for publishing button press data.
- Configure Wifi details.
Additionally, there should be a captive portal to configure the device initially or when the device is not connected to any network.

4. OTA updates.

I would like to have an option to update the firmware of the device over the air. Please note, the device should only allow OTA updates when it is connected to Wifi.

