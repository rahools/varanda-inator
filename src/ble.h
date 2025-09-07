#ifndef BLE_H
#define BLE_H

#include <Arduino.h>
#include <NimBLEDevice.h>

class BLEManager {
public:
    BLEManager();
    void begin();
    bool scanForTrustedDevices(String* trustedDevices, int deviceCount);
    void addTrustedDevice(String deviceAddress);
    void removeTrustedDevice(String deviceAddress);
    
private:
    bool isDeviceTrusted(String deviceAddress, String* trustedDevices, int deviceCount);
    static void scanCompleteCB(NimBLEScanResults results);
};

#endif