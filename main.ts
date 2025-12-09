input.onGesture(Gesture.LogoDown, function () {
    music.play(music.stringPlayable("C5 C5 C5 C5 C5 C5 C5 C5 ", 120), music.PlaybackMode.UntilDone)
    basic.showLeds(`
        # . . . #
        . # . # .
        # . . . #
        . . . . .
        # # # # #
        `)
})
input.onGesture(Gesture.Shake, function () {
    basic.showLeds(`
        . . . . .
        . # . # .
        . . . . .
        . # # # .
        # . . . #
        `)
    music.play(music.stringPlayable("D D D D D A A A ", 120), music.PlaybackMode.UntilDone)
})
input.onGesture(Gesture.EightG, function () {
    music.play(music.stringPlayable("C5 A C5 A C5 A C5 A ", 120), music.PlaybackMode.UntilDone)
    basic.showLeds(`
        # # . . .
        # . . # .
        . . . . .
        . . . . .
        . # # # .
        `)
})
music.play(music.stringPlayable("F E - - - - - - ", 120), music.PlaybackMode.UntilDone)
basic.showLeds(`
    . . . . .
    . # . # .
    . . . . .
    # . . . #
    . # # # .
    `)
basic.showLeds(`
    . . . . .
    . # . # .
    . . . . .
    # . . . #
    . # # # .
    `)
basic.showLeds(`
    . . . . .
    . # . # .
    . . . . .
    # . . . #
    . # # # .
    `)
basic.showLeds(`
    . . . . .
    . # . # .
    . . . . .
    # . . . #
    . # # # .
    `)
basic.showLeds(`
    . . . . .
    . # . # .
    . . . . .
    . . . . .
    # # # # #
    `)
basic.showLeds(`
    . . . . .
    . # . # .
    . . . . .
    . . # # #
    # # # # #
    `)
basic.showLeds(`
    . . . . .
    . # . # .
    . . . . .
    # # # . .
    # # # # #
    `)
basic.showLeds(`
    . . . . .
    . # . # .
    . . . . .
    # . . . #
    . # # # .
    `)
basic.forever(function () {
	
})
