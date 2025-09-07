#include "button.h"

TouchButton::TouchButton(int touchPin, int vibratorPin) 
    : _touchPin(touchPin), _vibratorPin(vibratorPin), _lastPressTime(0), _cooldown(1000), _lastState(false) {}

void TouchButton::begin() {
    pinMode(_touchPin, INPUT);
    pinMode(_vibratorPin, OUTPUT);
    digitalWrite(_vibratorPin, LOW);
}

bool TouchButton::isPressed() {
    bool currentState = digitalRead(_touchPin) == HIGH;
    
    if (currentState && !_lastState && (millis() - _lastPressTime >= _cooldown)) {
        _lastState = true;
        _lastPressTime = millis();
        return true;
    }
    
    if (!currentState) {
        _lastState = false;
    }
    
    return false;
}

void TouchButton::vibrate(int duration) {
    digitalWrite(_vibratorPin, HIGH);
    delay(duration);
    digitalWrite(_vibratorPin, LOW);
}

void TouchButton::setCooldown(unsigned long cooldown) {
    _cooldown = cooldown;
}