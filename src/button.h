#ifndef BUTTON_H
#define BUTTON_H

#include <Arduino.h>

class TouchButton {
public:
    TouchButton(int touchPin, int vibratorPin);
    void begin();
    bool isPressed();
    void vibrate(int duration = 100);
    void setCooldown(unsigned long cooldown);
    
private:
    int _touchPin;
    int _vibratorPin;
    unsigned long _lastPressTime;
    unsigned long _cooldown;
    bool _lastState;
};

#endif