#include "radar.h"

RadarSensor::RadarSensor(int pin) : _pin(pin), _range(5), _lastDetectionTime(0), _debounceDelay(1000), _lastState(false) {}

void RadarSensor::begin() {
    pinMode(_pin, INPUT);
}

bool RadarSensor::isPersonDetected() {
    bool currentState = digitalRead(_pin) == HIGH;
    
    if (currentState != _lastState) {
        if (millis() - _lastDetectionTime >= _debounceDelay) {
            _lastState = currentState;
            _lastDetectionTime = millis();
            return currentState;
        }
    }
    
    return _lastState;
}

void RadarSensor::setRange(int meters) {
    _range = constrain(meters, 1, 10); // Limit range to 1-10 meters
}

int RadarSensor::getRange() {
    return _range;
}