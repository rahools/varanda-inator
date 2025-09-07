#include "ble.h"

BLEManager::BLEManager() {}

void BLEManager::begin() {
    NimBLEDevice::init("Varanda-inator");
}

bool BLEManager::scanForTrustedDevices(String* trustedDevices, int deviceCount) {
    Serial.println("Starting BLE scan...");
    
    NimBLEScan* pScan = NimBLEDevice::getScan();
    pScan->setActiveScan(true);
    pScan->setInterval(45);
    pScan->setWindow(15);
    
    NimBLEScanResults results = pScan->start(3, false);
    
    Serial.print("Found ");
    Serial.print(results.getCount());
    Serial.println(" BLE devices");
    
    for (int i = 0; i < results.getCount(); i++) {
        NimBLEAdvertisedDevice device = results.getDevice(i);
        String deviceAddress = device.getAddress().toString().c_str();
        
        Serial.print("Checking device: ");
        Serial.println(deviceAddress);
        
        if (isDeviceTrusted(deviceAddress, trustedDevices, deviceCount)) {
            Serial.print("Trusted device found: ");
            Serial.println(deviceAddress);
            pScan->stop();
            return true;
        }
    }
    
    pScan->stop();
    return false;
}

bool BLEManager::isDeviceTrusted(String deviceAddress, String* trustedDevices, int deviceCount) {
    for (int i = 0; i < deviceCount; i++) {
        if (deviceAddress.equalsIgnoreCase(trustedDevices[i])) {
            return true;
        }
    }
    return false;
}

void BLEManager::addTrustedDevice(String deviceAddress) {
    // This would be implemented when we add device management
    Serial.print("Adding trusted device: ");
    Serial.println(deviceAddress);
}

void BLEManager::removeTrustedDevice(String deviceAddress) {
    // This would be implemented when we add device management
    Serial.print("Removing trusted device: ");
    Serial.println(deviceAddress);
}

void BLEManager::scanCompleteCB(NimBLEScanResults results) {
    Serial.println("BLE scan complete");
}