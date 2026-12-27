// BOTÓN A: ENCENDER Y APAGAR PROGRESIVAMENTE
input.onButtonPressed(Button.A, function () {
    pixels.clear()
    for (let i = 0; i <= 7; i++) {
        pixels.setPixelColor(i, neopixel.colors(NeoPixelColors.Red))
        pixels.show()
        basic.pause(300)
    }
})
// BOTÓN B: ENCENDER TODOS Y APAGAR DEL 8 AL 1
input.onButtonPressed(Button.B, function () {
    j = 7
    pixels.clear()
    while (j >= 0) {
        pixels.setPixelColor(j, neopixel.colors(NeoPixelColors.Yellow))
        pixels.show()
        basic.pause(300)
        j = j - 1
    }
})
let j = 0
let pixels: neopixel.Strip = null
pixels = neopixel.create(DigitalPin.P0, 8, NeoPixelMode.RGB)
pixels.setBrightness(5)
pixels.show()
pixels.clear()
