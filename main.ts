basic.forever(function () {
    basic.showNumber(input.lightLevel())
    if (input.lightLevel() < 150) {
        pins.digitalWritePin(DigitalPin.P0, 1)
        pins.digitalWritePin(DigitalPin.P0, 1)
    } else if (input.lightLevel() > 150) {
        pins.digitalWritePin(DigitalPin.P0, 0)
        pins.digitalWritePin(DigitalPin.P0, 0)
    }
})
