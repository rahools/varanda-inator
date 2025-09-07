#ifndef RADAR_H
#define RADAR_H

#include <Arduino.h>

class RadarSensor {
public:
    RadarSensor(int pin);
    void begin();
    bool isPersonDetected();
    void setRange(int meters);
    int getRange();
    
private:
    int _pin;
    int _range;
    unsigned long _lastDetectionTime;
    unsigned long _debounceDelay;
    bool _lastState;
};

#endif