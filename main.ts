radio.onReceivedString(function (receivedString) {
    if (receivedString == "control") {
        basic.showIcon(IconNames.Pitchfork)
        basic.pause(1000)
        inclinaison = input.rotation(Rotation.Pitch)
        // Seuil à définir
        if ((0 as any) < (-160 as any)) {
            basic.showIcon(IconNames.Skull)
            radio.sendString("alerte")
        } else {
            basic.showIcon(IconNames.Rabbit)
        }
    }
})
let inclinaison = 0
radio.setGroup(1)
basic.showIcon(IconNames.Rabbit)
